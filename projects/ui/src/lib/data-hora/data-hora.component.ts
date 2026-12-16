import { booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LkControle, LkEstado } from '../core/controle';
import { lkId } from '../core/ids';
import { LkMensagem } from '../mensagem/mensagem.component';

/**
 * Data e hora (DSGOV: Datetimepicker). Usa o seletor nativo do navegador e do celular (acessível e no idioma do aparelho).
 * Valor em texto ISO: `data` → "2026-12-16", `hora` → "08:30", `data-hora` → "2026-12-16T08:30".
 */
@Component({
  selector: 'lk-data-hora',
  imports: [LkMensagem],
  templateUrl: './data-hora.component.html',
  styleUrl: './data-hora.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LkDataHora), multi: true }],
  host: { '[class]': 'classes()' }
})
export class LkDataHora extends LkControle<string> {
  readonly modo = input<'data' | 'hora' | 'data-hora'>('data');
  readonly rotulo = input('');
  readonly ajuda = input('');
  readonly estado = input<LkEstado>('normal');
  readonly mensagem = input('');
  readonly obrigatorio = input(false, { transform: booleanAttribute });
  readonly minimo = input<string | null>(null);
  readonly maximo = input<string | null>(null);
  readonly id = input(lkId('data'));
  protected readonly tipoNativo = computed(() => ({ data: 'date', hora: 'time', 'data-hora': 'datetime-local' })[this.modo()]);
  protected readonly mostraMensagem = computed(() => this.estado() !== 'normal' && !!this.mensagem());
  readonly classes = computed(() => [this.estado(), this.inativo() ? 'inativo' : ''].join(' '));

  protected valorInicial(): string {
    return '';
  }

  mudar(evento: Event): void {
    this.alterar((evento.target as HTMLInputElement).value);
  }

  sair(): void {
    this.tocar();
  }
}
