import { booleanAttribute, ChangeDetectionStrategy, Component, computed, contentChildren, input, model, TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { LkCarregamento } from '@linkless/ui/carregamento';
import { injetarTextos } from '@linkless/ui/core';
import { gruposDeColunas, LkCelula, LkColuna, LkOrdem, ordenarLinhas, proximaOrdem } from './coluna';

/**
 * Tabela (DSGOV: Table): colunas, ordenação ao clicar no título, seleção de linhas, carregando e "nada para mostrar".
 * Colunas com `grupo` ganham uma linha a mais no cabeçalho (DSGOV: cabeçalho agrupado).
 * Ordena sozinha, a não ser com `ordenacaoExterna` (ex.: ordem feita na API): aí só emite `[(ordem)]`.
 */
@Component({
  selector: 'lk-tabela',
  imports: [NgTemplateOutlet, LkCarregamento],
  templateUrl: './tabela.component.html',
  styleUrl: './tabela.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'densidade()' }
})
export class LkTabela<T = Record<string, unknown>> {
  readonly colunas = input.required<LkColuna<T>[]>();
  readonly linhas = input<T[]>([]);
  readonly titulo = input('');
  readonly ordem = model<LkOrdem>(null);
  readonly ordenacaoExterna = input(false, { transform: booleanAttribute });
  readonly selecionavel = input(false, { transform: booleanAttribute });
  readonly selecionadas = model<T[]>([]);
  readonly carregando = input(false, { transform: booleanAttribute });
  readonly densidade = input<'normal' | 'compacta' | 'espacada'>('normal');
  /** Identifica a linha no @for (padrão: a própria linha). */
  readonly rastrear = input<(linha: T) => unknown>((l) => l);
  readonly celulas = contentChildren(LkCelula);
  protected readonly textos = injetarTextos();

  protected readonly grupos = computed(() => gruposDeColunas(this.colunas()));
  protected readonly colunasDosGrupos = computed(() => this.colunas().filter((c) => c.grupo));
  protected readonly visiveis = computed(() => (this.ordenacaoExterna() ? this.linhas() : ordenarLinhas(this.linhas(), this.colunas(), this.ordem())));
  protected readonly todas = computed(() => this.linhas().length > 0 && this.linhas().every((l) => this.selecionadas().includes(l)));
  protected readonly algumas = computed(() => this.selecionadas().length > 0 && !this.todas());

  template(chave: string): TemplateRef<unknown> | null {
    return this.celulas().find((c) => c.lkCelula() === chave)?.template ?? null;
  }

  texto(linha: T, coluna: LkColuna<T>): unknown {
    return coluna.valor ? coluna.valor(linha) : (linha as Record<string, unknown>)[coluna.chave];
  }

  ordenar(coluna: LkColuna<T>): void {
    if (coluna.ordenavel) this.ordem.set(proximaOrdem(this.ordem(), coluna.chave));
  }

  direcao(coluna: LkColuna<T>): 'ascending' | 'descending' | 'none' | null {
    if (!coluna.ordenavel) return null;
    const o = this.ordem();
    return o?.chave === coluna.chave ? (o.direcao === 'asc' ? 'ascending' : 'descending') : 'none';
  }

  marcada(linha: T): boolean {
    return this.selecionadas().includes(linha);
  }

  alternar(linha: T): void {
    this.selecionadas.set(this.marcada(linha) ? this.selecionadas().filter((l) => l !== linha) : [...this.selecionadas(), linha]);
  }

  alternarTodas(): void {
    this.selecionadas.set(this.todas() ? [] : [...this.linhas()]);
  }
}
