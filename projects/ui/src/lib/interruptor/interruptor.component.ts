import { booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LkControle } from '@linkless/ui/core';
import { lkId } from '@linkless/ui/core';

/** Interruptor (DSGOV: Switch): liga e desliga na hora, sem botão de salvar. */
@Component({
  selector: 'lk-interruptor',
  templateUrl: './interruptor.component.html',
  styleUrl: './interruptor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LkInterruptor), multi: true }],
  host: { '[class]': 'classes()' }
})
export class LkInterruptor extends LkControle<boolean> {
  readonly tamanho = input<'pequeno' | 'medio'>('medio');
  /** Texto à esquerda (padrão: à direita). */
  readonly textoAntes = input(false, { transform: booleanAttribute });
  readonly id = input(lkId('interruptor'));
  readonly classes = computed(() => [this.tamanho(), this.textoAntes() ? 'antes' : '', this.inativo() ? 'inativo' : ''].join(' '));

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
