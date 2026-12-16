import { booleanAttribute, ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { lkId } from '@linkless/ui/core';
import { LkGrupoRadio } from './grupo-radio.component';

/** Uma opção do `lk-grupo-radio`. */
@Component({
  selector: 'lk-radio',
  templateUrl: './radio.component.html',
  styleUrl: './radio.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.inativo]': 'inativo()', '[class.erro]': "grupo.estado() === 'erro'" }
})
export class LkRadio {
  protected readonly grupo = inject(LkGrupoRadio);
  readonly valor = input<unknown>(null);
  readonly desabilitado = input(false, { transform: booleanAttribute });
  readonly id = input(lkId('radio-opcao'));
  readonly marcado = computed(() => this.grupo.value() === this.valor());
  readonly inativo = computed(() => this.desabilitado() || this.grupo.inativo());
}
