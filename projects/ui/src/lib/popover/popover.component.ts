import { afterRenderEffect, ChangeDetectionStrategy, Component, ElementRef, input, model, signal, viewChild } from '@angular/core';
import { injetarTextos, lkId, mostrarPainel } from '@linkless/ui/core';

export type LkPopoverTipo = 'info' | 'sucesso' | 'aviso' | 'perigo';

/**
 * Popover (DSGOV: Tooltip "popover"): balão com título, ícone, imagem (`lkPopoverImagem`), texto e botões
 * (`lkPopoverRodape`), aberto pelo clique num botão com `[lkPopover]="pop"`. Fecha no X, no Esc e clicando fora.
 * `<button lkBotao [lkPopover]="pop">Ajuda</button> <lk-popover #pop titulo="Peso">...</lk-popover>`
 */
@Component({
  selector: 'lk-popover',
  templateUrl: './popover.component.html',
  styleUrl: './popover.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:pointerdown)': 'cliqueFora($event)' }
})
export class LkPopover {
  readonly titulo = input('');
  readonly tipo = input<LkPopoverTipo | null>(null);
  readonly aberto = model(false);
  readonly id = input(lkId('popover'));
  protected readonly textos = injetarTextos();
  private readonly painel = viewChild<ElementRef<HTMLElement>>('painel');
  private readonly ancora = signal<HTMLElement | null>(null);

  constructor() {
    afterRenderEffect((aoLimpar) => {
      const painel = this.painel()?.nativeElement;
      const ancora = this.ancora();
      if (!painel || !ancora) return;
      aoLimpar(mostrarPainel(painel, ancora));
      painel.focus();
    });
  }

  abrir(ancora: HTMLElement): void {
    this.ancora.set(ancora);
    this.aberto.set(true);
  }

  alternar(ancora: HTMLElement): void {
    if (this.aberto()) this.fechar();
    else this.abrir(ancora);
  }

  fechar(devolverFoco = true): void {
    if (!this.aberto()) return;
    this.aberto.set(false);
    if (devolverFoco) this.ancora()?.focus();
  }

  teclar(evento: KeyboardEvent): void {
    if (evento.key !== 'Escape') return;
    evento.preventDefault();
    evento.stopPropagation();
    this.fechar();
  }

  cliqueFora(evento: Event): void {
    if (!this.aberto()) return;
    const caminho = evento.composedPath();
    const painel = this.painel()?.nativeElement;
    const ancora = this.ancora();
    if ((painel && caminho.includes(painel)) || (ancora && caminho.includes(ancora))) return;
    this.fechar(false);
  }
}
