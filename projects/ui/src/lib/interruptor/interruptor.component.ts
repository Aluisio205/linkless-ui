import { booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LkControle } from '@linkless/ui/core';
import { lkId } from '@linkless/ui/core';

/**
 * Interruptor (DSGOV: Switch): liga e desliga na hora, sem botão de salvar.
 * Texto à direita (padrão), à esquerda (`textoAntes`) ou em cima (`textoEmCima`). `icone` mostra ✓/✕ na bolinha.
 * `textoLigado` e `textoDesligado` mostram o estado ao lado ("Ligado", "Desligado").
 */
@Component({
  selector: 'lk-interruptor',
  templateUrl: './interruptor.component.html',
  styleUrl: './interruptor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LkInterruptor), multi: true }],
  host: { '[class]': 'classes()' }
})
export class LkInterruptor extends LkControle<boolean> {
  readonly tamanho = input<'pequeno' | 'medio' | 'grande'>('medio');
  /** Texto à esquerda (padrão: à direita). */
  readonly textoAntes = input(false, { transform: booleanAttribute });
  readonly textoEmCima = input(false, { transform: booleanAttribute });
  readonly icone = input(false, { transform: booleanAttribute });
  readonly textoLigado = input('');
  readonly textoDesligado = input('');
  readonly id = input(lkId('interruptor'));
  readonly classes = computed(() => [this.tamanho(), this.textoAntes() ? 'antes' : '', this.textoEmCima() ? 'em-cima' : '', this.inativo() ? 'inativo' : ''].join(' '));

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
