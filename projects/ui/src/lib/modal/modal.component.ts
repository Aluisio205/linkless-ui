import { booleanAttribute, ChangeDetectionStrategy, Component, computed, effect, ElementRef, input, model, output, viewChild } from '@angular/core';
import { lkId } from '@linkless/ui/core';
import { injetarTextos } from '@linkless/ui/core';

/**
 * Modal (DSGOV: Modal). Usa o `<dialog>` nativo: prende o foco e devolve o foco a quem abriu.
 * Só fecha pelo X, por um botão dela ou pelo pai: nem clique fora nem Esc fecham. `semFechar` esconde o X.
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
    // Só o X, um botão da modal ou o pai (pelo `aberta`) fecham. Se o navegador fechar sozinho
    // (Esc repetido, botão voltar do Android), a modal volta a abrir.
    const d = this.dialogo().nativeElement;
    if (this.aberta()) {
      d.showModal?.();
      return;
    }
    this.fechada.emit();
  }

  aoCancelar(evento: Event): void {
    evento.preventDefault();
  }

  aoEsc(evento: Event): void {
    evento.preventDefault();
  }
}
