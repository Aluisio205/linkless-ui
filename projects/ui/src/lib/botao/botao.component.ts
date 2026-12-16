import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { injetarTextos } from '../core/textos';
import { LkCarregamento } from '../carregamento/carregamento.component';

export type LkBotaoVariante = 'primario' | 'secundario' | 'terciario' | 'perigo' | 'destaque';

/**
 * Botão (DSGOV: Button). Use no próprio `<button>` ou `<a>`: `<button lkBotao variante="primario">Salvar</button>`.
 * `circulo` para botão só com ícone (dê um `aria-label`), `bloco` para ocupar a largura toda.
 */
@Component({
  selector: 'button[lkBotao], a[lkBotao]',
  imports: [LkCarregamento],
  templateUrl: './botao.component.html',
  styleUrl: './botao.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'classes()',
    '[attr.aria-busy]': 'carregando() || null',
    '[attr.aria-disabled]': 'carregando() || null'
  }
})
export class LkBotao {
  readonly variante = input<LkBotaoVariante>('secundario');
  readonly tamanho = input<'pequeno' | 'medio' | 'grande'>('medio');
  readonly circulo = input(false, { transform: booleanAttribute });
  readonly bloco = input(false, { transform: booleanAttribute });
  readonly carregando = input(false, { transform: booleanAttribute });
  protected readonly textos = injetarTextos();

  readonly classes = computed(() =>
    ['lk-botao', this.variante(), this.tamanho(), this.circulo() ? 'circulo' : '', this.bloco() ? 'bloco' : '', this.carregando() ? 'carregando' : '']
      .filter(Boolean)
      .join(' ')
  );
}
