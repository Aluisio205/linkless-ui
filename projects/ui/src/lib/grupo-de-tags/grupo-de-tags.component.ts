import { booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LkControle } from '@linkless/ui/core';

/** Uma tag que pode ser escolhida. */
export interface LkTagDeEscolha<T = unknown> {
  valor: T;
  rotulo: string;
  desabilitada?: boolean;
}

/**
 * Tags selecionáveis (DSGOV: Tag, "interação" e "seleção"). Com `multiplo`, várias ficam marcadas (valor: lista);
 * sem ele, uma só (valor: o `valor` da tag; clicar na marcada desmarca, a não ser com `obrigatorio`).
 */
@Component({
  selector: 'lk-grupo-de-tags',
  templateUrl: './grupo-de-tags.component.html',
  styleUrl: './grupo-de-tags.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LkGrupoDeTags), multi: true }],
  host: { '[class]': 'tamanho()' }
})
export class LkGrupoDeTags extends LkControle<unknown> {
  readonly opcoes = input<LkTagDeEscolha[]>([]);
  readonly multiplo = input(false, { transform: booleanAttribute });
  readonly obrigatorio = input(false, { transform: booleanAttribute });
  readonly rotulo = input('');
  readonly tamanho = input<'pequeno' | 'medio' | 'grande'>('medio');

  protected readonly selecionados = computed<unknown[]>(() => {
    const v = this.value();
    return this.multiplo() ? (Array.isArray(v) ? v : []) : v === null || v === undefined ? [] : [v];
  });

  protected valorInicial(): unknown {
    return null;
  }

  marcada(o: LkTagDeEscolha): boolean {
    return this.selecionados().includes(o.valor);
  }

  alternar(o: LkTagDeEscolha): void {
    if (o.desabilitada || this.inativo()) return;
    const marcada = this.marcada(o);
    if (this.multiplo()) {
      const atual = this.selecionados();
      this.alterar(marcada ? atual.filter((v) => v !== o.valor) : [...atual, o.valor]);
    } else if (!marcada) {
      this.alterar(o.valor);
    } else if (!this.obrigatorio()) {
      this.alterar(null);
    }
    this.tocar();
  }
}
