import { booleanAttribute, ChangeDetectionStrategy, Component, computed, effect, ElementRef, input, model, output, viewChild } from '@angular/core';
import { lkId } from '@linkless/ui/core';
import { injetarTextos } from '@linkless/ui/core';

/**
 * Modal (DSGOV: Modal). Usa o `<dialog>` nativo: prende o foco, fecha no Esc e devolve o foco a quem abriu.
 * `[(aberta)]` abre e fecha; botões vão no elemento com `lkModalRodape`.
 */
@Component({
  selector: 'lk-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LkModal {
  readonly aberta = model(false);
  readonly titulo = input('');
  readonly tamanho = input<'pequeno' | 'medio' | 'grande'>('medio');
  /** Fechar clicando fora (padrão: sim). */
  readonly fecharFora = input(true, { transform: booleanAttribute });
  readonly semFechar = input(false, { transform: booleanAttribute });
  readonly fechada = output<void>();
  protected readonly textos = injetarTextos();
  protected readonly idTitulo = lkId('modal-titulo');
  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');
  protected readonly classes = computed(() => `dialogo ${this.tamanho()}`);

  constructor() {
    effect(() => {
      const d = this.dialogo().nativeElement;
      if (this.aberta() && !d.open) d.showModal?.();
      else if (!this.aberta() && d.open) d.close();
    });
  }

  fechar(): void {
    if (this.semFechar()) return;
    this.aberta.set(false);
  }

  aoFechar(): void {
    if (this.aberta()) this.aberta.set(false);
    this.fechada.emit();
  }

  aoCancelar(evento: Event): void {
    if (this.semFechar()) evento.preventDefault();
  }

  cliqueNoFundo(evento: MouseEvent): void {
    if (this.fecharFora() && evento.target === this.dialogo().nativeElement) this.fechar();
  }
}
