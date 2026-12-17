import { afterRenderEffect, ChangeDetectionStrategy, Component, ElementRef, input, model, output, signal, viewChild, viewChildren } from '@angular/core';
import { injetarTextos, lkId, mostrarPainel } from '@linkless/ui/core';

export interface LkAcao<T = string> {
  rotulo: string;
  valor: T;
  /** Ícone: o `d` de um `<path>` num quadro de 24×24, com traço. */
  icone?: string;
  desabilitado?: boolean;
  /** Ação destrutiva (excluir): texto em vermelho. */
  perigo?: boolean;
  /** Linha acima da ação, para separar grupos. */
  separar?: boolean;
}

/**
 * Menu de contexto (DSGOV: Menu contextual / dropdown): botão "⋮" que abre a lista de ações.
 * Teclado: setas, Home/End, Enter e Esc. O botão pode ser trocado por conteúdo próprio com `lkMenuGatilho`
 * (ex.: avatar com "Olá, Ana ▾", DSGOV: avatar com menu).
 * `<lk-menu-de-contexto [acoes]="acoes" (escolher)="fazer($event)" />`
 */
@Component({
  selector: 'lk-menu-de-contexto',
  templateUrl: './menu-de-contexto.component.html',
  styleUrl: './menu-de-contexto.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:pointerdown)': 'cliqueFora($event)' }
})
export class LkMenuDeContexto<T = string> {
  readonly acoes = input<LkAcao<T>[]>([]);
  /** Nome do botão para leitores de tela (padrão "Mais ações"). */
  readonly rotulo = input('');
  readonly aberto = model(false);
  readonly escolher = output<T>();
  readonly id = input(lkId('menu-contexto'));
  protected readonly textos = injetarTextos();
  private readonly gatilho = viewChild.required<ElementRef<HTMLButtonElement>>('gatilho');
  private readonly painel = viewChild<ElementRef<HTMLElement>>('painel');
  private readonly itens = viewChildren<ElementRef<HTMLButtonElement>>('item');
  private readonly focarEm = signal<'primeiro' | 'ultimo'>('primeiro');

  constructor() {
    afterRenderEffect((aoLimpar) => {
      const painel = this.painel()?.nativeElement;
      if (!painel) return;
      aoLimpar(mostrarPainel(painel, this.gatilho().nativeElement));
      const ativos = this.ativos();
      (this.focarEm() === 'ultimo' ? ativos.at(-1) : ativos[0])?.focus();
    });
  }

  alternar(): void {
    this.focarEm.set('primeiro');
    this.aberto.update((a) => !a);
  }

  teclarGatilho(evento: KeyboardEvent): void {
    if (evento.key !== 'ArrowDown' && evento.key !== 'ArrowUp') return;
    evento.preventDefault();
    this.focarEm.set(evento.key === 'ArrowUp' ? 'ultimo' : 'primeiro');
    this.aberto.set(true);
  }

  fechar(devolverFoco = true): void {
    if (!this.aberto()) return;
    this.aberto.set(false);
    if (devolverFoco) this.gatilho().nativeElement.focus();
  }

  escolha(acao: LkAcao<T>): void {
    if (acao.desabilitado) return;
    this.fechar();
    this.escolher.emit(acao.valor);
  }

  teclar(evento: KeyboardEvent): void {
    const ativos = this.ativos();
    const i = ativos.indexOf(document.activeElement as HTMLButtonElement);
    let alvo: HTMLButtonElement | undefined;
    switch (evento.key) {
      case 'ArrowDown': alvo = ativos[(i + 1) % ativos.length]; break;
      case 'ArrowUp': alvo = ativos[(i - 1 + ativos.length) % ativos.length]; break;
      case 'Home': alvo = ativos[0]; break;
      case 'End': alvo = ativos.at(-1); break;
      case 'Escape': evento.stopPropagation(); this.fechar(); break;
      case 'Tab': this.fechar(false); return;
      default: return;
    }
    evento.preventDefault();
    alvo?.focus();
  }

  cliqueFora(evento: Event): void {
    if (!this.aberto()) return;
    const caminho = evento.composedPath();
    const painel = this.painel()?.nativeElement;
    if ((painel && caminho.includes(painel)) || caminho.includes(this.gatilho().nativeElement)) return;
    this.fechar(false);
  }

  private ativos(): HTMLButtonElement[] {
    return this.itens().map((r) => r.nativeElement).filter((b) => !b.disabled);
  }
}
