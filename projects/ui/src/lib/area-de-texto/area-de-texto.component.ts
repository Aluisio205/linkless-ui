import { booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LkControle, LkEstado } from '@linkless/ui/core';
import { lkId } from '@linkless/ui/core';
import { injetarTextos } from '@linkless/ui/core';
import { LkMensagem } from '@linkless/ui/mensagem';

/** Área de texto (DSGOV: Textarea). Com `maximo`, mostra o contador de caracteres. */
@Component({
  selector: 'lk-area-de-texto',
  imports: [LkMensagem],
  templateUrl: './area-de-texto.component.html',
  styleUrl: './area-de-texto.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LkAreaDeTexto), multi: true }],
  host: { '[class]': 'classes()' }
})
export class LkAreaDeTexto extends LkControle<string> {
  readonly rotulo = input('');
  readonly ajuda = input('');
  readonly estado = input<LkEstado>('normal');
  readonly mensagem = input('');
  readonly placeholder = input('');
  readonly obrigatorio = input(false, { transform: booleanAttribute });
  readonly linhas = input(4);
  readonly tamanho = input<'pequeno' | 'medio' | 'grande'>('medio');
  readonly destaque = input(false, { transform: booleanAttribute });
  readonly rotuloAoLado = input(false, { transform: booleanAttribute });
  readonly maximo = input<number | null>(null);
  readonly id = input(lkId('area'));
  protected readonly textos = injetarTextos();
  protected readonly idAjuda = computed(() => `${this.id()}-ajuda`);
  protected readonly mostraMensagem = computed(() => this.estado() !== 'normal' && !!this.mensagem());
  readonly classes = computed(() => [this.estado(), this.tamanho(), this.destaque() ? 'destaque' : '', this.rotuloAoLado() ? 'rotulo-ao-lado' : '', this.inativo() ? 'inativo' : ''].join(' '));

  protected valorInicial(): string {
    return '';
  }

  digitar(evento: Event): void {
    this.alterar((evento.target as HTMLTextAreaElement).value);
  }

  sair(): void {
    this.tocar();
  }
}
