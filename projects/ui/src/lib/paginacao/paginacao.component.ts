import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { injetarTextos } from '@linkless/ui/core';
import { LkSelecao, type LkOpcao } from '@linkless/ui/selecao';
import { paginasVisiveis, totalDePaginas } from './paginas';

/**
 * Paginação (DSGOV: Pagination). `[(pagina)]` (começa em 1), `total` de itens e `[(porPagina)]`.
 * Com `opcoesPorPagina`, mostra o seletor de itens por página. `compacta` mostra só "‹ 3 de 9 ›" (celular).
 */
@Component({
  selector: 'lk-paginacao',
  templateUrl: './paginacao.component.html',
  styleUrl: './paginacao.component.scss',
  imports: [LkSelecao],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.compacta]': 'compacta()' }
})
export class LkPaginacao {
  readonly pagina = model(1);
  readonly total = input.required<number>();
  readonly porPagina = model(10);
  readonly opcoesPorPagina = input<number[]>([]);
  readonly compacta = input(false, { transform: booleanAttribute });
  protected readonly textos = injetarTextos();

  readonly paginas = computed(() => totalDePaginas(this.total(), this.porPagina()));
  readonly visiveis = computed(() => paginasVisiveis(this.pagina(), this.paginas()));
  readonly inicio = computed(() => (this.total() ? (this.pagina() - 1) * this.porPagina() + 1 : 0));
  readonly fim = computed(() => Math.min(this.total(), this.pagina() * this.porPagina()));

  ir(p: number): void {
    const destino = Math.min(Math.max(1, p), this.paginas());
    if (destino !== this.pagina()) this.pagina.set(destino);
  }

  protected readonly opcoesSelecao = computed<LkOpcao<number>[]>(() => this.opcoesPorPagina().map((n) => ({ valor: n, rotulo: String(n) })));

  mudarPorPagina(valor: unknown): void {
    this.porPagina.set(Number(valor));
    this.pagina.set(1);
  }
}
