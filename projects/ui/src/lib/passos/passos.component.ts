import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { injetarTextos } from '@linkless/ui/core';

export interface LkPasso {
  rotulo: string;
  descricao?: string;
  /** Passo com problema (ex.: dados faltando). */
  erro?: boolean;
  desabilitado?: boolean;
}

/**
 * Passos (DSGOV: Step): mostra em que etapa de um fluxo a pessoa está. `[(atual)]` começa em 0.
 * `navegavel` deixa clicar nos passos já feitos. Na vertical em telas estreitas, se `vertical`.
 */
@Component({
  selector: 'lk-passos',
  templateUrl: './passos.component.html',
  styleUrl: './passos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.vertical]': 'vertical()' }
})
export class LkPassos {
  readonly passos = input<LkPasso[]>([]);
  readonly atual = model(0);
  readonly navegavel = input(false, { transform: booleanAttribute });
  readonly vertical = input(false, { transform: booleanAttribute });
  protected readonly textos = injetarTextos();
  readonly estados = computed(() => this.passos().map((p, i) => (p.erro ? 'erro' : i < this.atual() ? 'feito' : i === this.atual() ? 'atual' : 'futuro')));

  ir(i: number): void {
    const p = this.passos()[i];
    if (this.navegavel() && p && !p.desabilitado && i <= this.atual()) this.atual.set(i);
  }
}
