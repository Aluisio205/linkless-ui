import { booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input, signal } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LkControle, LkEstado } from '@linkless/ui/core';
import { lkId } from '@linkless/ui/core';
import { injetarTextos } from '@linkless/ui/core';
import { LkMensagem } from '@linkless/ui/mensagem';

/**
 * Campo de texto (DSGOV: Input). Funciona com `[(value)]`, `formControlName` e `ngModel`.
 * Ícones antes/depois do texto: elementos com `lkPrefixo` / `lkSufixo` dentro do componente.
 */
@Component({
  selector: 'lk-campo',
  imports: [LkMensagem],
  templateUrl: './campo.component.html',
  styleUrl: './campo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LkCampo), multi: true }],
  host: { '[class]': 'classes()' }
})
export class LkCampo extends LkControle<string> {
  readonly rotulo = input('');
  readonly ajuda = input('');
  readonly estado = input<LkEstado>('normal');
  /** Texto do estado (erro, sucesso, aviso), mostrado embaixo do campo. */
  readonly mensagem = input('');
  readonly tipo = input<'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url'>('text');
  readonly placeholder = input('');
  readonly obrigatorio = input(false, { transform: booleanAttribute });
  readonly somenteLeitura = input(false, { transform: booleanAttribute });
  readonly limpavel = input(false, { transform: booleanAttribute });
  readonly tamanho = input<'pequeno' | 'medio' | 'grande'>('medio');
  /** Fundo cinza e sem borda (DSGOV: highlight). */
  readonly destaque = input(false, { transform: booleanAttribute });
  /** Rótulo à esquerda do campo (DSGOV: inline). */
  readonly rotuloAoLado = input(false, { transform: booleanAttribute });
  readonly autocomplete = input<string | null>(null);
  readonly inputmode = input<string | null>(null);
  readonly maximo = input<number | null>(null);
  readonly id = input(lkId('campo'));

  protected readonly textos = injetarTextos();
  protected readonly senhaVisivel = signal(false);
  protected readonly idAjuda = computed(() => `${this.id()}-ajuda`);
  protected readonly idMensagem = computed(() => `${this.id()}-mensagem`);
  protected readonly tipoNativo = computed(() => (this.tipo() === 'password' && this.senhaVisivel() ? 'text' : this.tipo()));
  protected readonly descritoPor = computed(
    () => [this.ajuda() ? this.idAjuda() : '', this.mostraMensagem() ? this.idMensagem() : ''].filter(Boolean).join(' ') || null
  );
  protected readonly mostraMensagem = computed(() => this.estado() !== 'normal' && !!this.mensagem());
  readonly classes = computed(() => [this.estado(), this.tamanho(), this.destaque() ? 'destaque' : '', this.rotuloAoLado() ? 'rotulo-ao-lado' : '', this.inativo() ? 'inativo' : ''].join(' '));

  protected valorInicial(): string {
    return '';
  }

  digitar(evento: Event): void {
    this.alterar((evento.target as HTMLInputElement).value);
  }

  limpar(campo: HTMLInputElement): void {
    this.alterar('');
    campo.focus();
  }

  sair(): void {
    this.tocar();
  }
}
