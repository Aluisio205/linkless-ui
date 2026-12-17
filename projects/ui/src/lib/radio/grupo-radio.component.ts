import { booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LkControle, LkEstado } from '@linkless/ui/core';
import { lkId } from '@linkless/ui/core';
import { LkMensagem } from '@linkless/ui/mensagem';

/**
 * Grupo de radios (DSGOV: Radio). O valor é o `valor` do `lk-radio` marcado.
 * `<lk-grupo-radio rotulo="Alternativas" [(value)]="alt"><lk-radio valor="5">A a E</lk-radio>...</lk-grupo-radio>`
 */
@Component({
  selector: 'lk-grupo-radio',
  imports: [LkMensagem],
  templateUrl: './grupo-radio.component.html',
  styleUrl: './grupo-radio.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LkGrupoRadio), multi: true }],
  host: { '[class]': 'classes()' }
})
export class LkGrupoRadio extends LkControle<unknown> {
  readonly rotulo = input('');
  readonly ajuda = input('');
  readonly mensagem = input('');
  readonly horizontal = input(false, { transform: booleanAttribute });
  readonly estado = input<LkEstado>('normal');
  readonly nome = input(lkId('radio'));
  readonly classes = computed(() => [this.estado(), this.horizontal() ? 'horizontal' : '', this.inativo() ? 'inativo' : ''].join(' '));

  protected valorInicial(): unknown {
    return null;
  }

  escolher(valor: unknown): void {
    this.alterar(valor);
  }

  sair(): void {
    this.tocar();
  }
}
