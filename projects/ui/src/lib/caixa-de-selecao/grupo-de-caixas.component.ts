import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LkEstado, lkId } from '@linkless/ui/core';
import { LkMensagem } from '@linkless/ui/mensagem';

/**
 * Grupo de caixas de seleção (DSGOV: Checkbox, com rótulo e "inline"). Só agrupa: cada `lk-caixa-de-selecao`
 * guarda o próprio valor. `<lk-grupo-de-caixas rotulo="Matérias" horizontal>...</lk-grupo-de-caixas>`
 */
@Component({
  selector: 'lk-grupo-de-caixas',
  imports: [LkMensagem],
  templateUrl: './grupo-de-caixas.component.html',
  styleUrl: './grupo-de-caixas.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classes()' }
})
export class LkGrupoDeCaixas {
  readonly rotulo = input('');
  readonly ajuda = input('');
  readonly horizontal = input(false, { transform: booleanAttribute });
  readonly estado = input<LkEstado>('normal');
  readonly mensagem = input('');
  readonly id = input(lkId('caixas'));
  protected readonly mostraMensagem = computed(() => this.estado() !== 'normal' && !!this.mensagem());
  readonly classes = computed(() => [this.estado(), this.horizontal() ? 'horizontal' : ''].join(' '));
}
