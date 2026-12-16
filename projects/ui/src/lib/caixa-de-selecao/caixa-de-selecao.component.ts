import { booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LkControle, LkEstado } from '@linkless/ui/core';
import { lkId } from '@linkless/ui/core';

/** Caixa de seleção (DSGOV: Checkbox). `indeterminado` para "alguns marcados" (ex.: selecionar todos). */
@Component({
  selector: 'lk-caixa-de-selecao',
  templateUrl: './caixa-de-selecao.component.html',
  styleUrl: './caixa-de-selecao.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LkCaixaDeSelecao), multi: true }],
  host: { '[class]': 'classes()' }
})
export class LkCaixaDeSelecao extends LkControle<boolean> {
  readonly indeterminado = input(false, { transform: booleanAttribute });
  readonly estado = input<LkEstado>('normal');
  readonly id = input(lkId('caixa'));
  readonly classes = computed(() => [this.estado(), this.inativo() ? 'inativo' : ''].join(' '));

  protected valorInicial(): boolean {
    return false;
  }

  mudar(evento: Event): void {
    this.alterar((evento.target as HTMLInputElement).checked);
  }

  sair(): void {
    this.tocar();
  }
}
