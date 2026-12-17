import { Directive, TemplateRef, inject, input } from '@angular/core';

/** Coluna da `lk-tabela`. */
export interface LkColuna<T = Record<string, unknown>> {
  chave: string;
  titulo: string;
  ordenavel?: boolean;
  alinhamento?: 'esquerda' | 'centro' | 'direita';
  /** Texto da célula a partir da linha (padrão: linha[chave]). */
  valor?: (linha: T) => unknown;
  /** Some em telas estreitas. */
  esconderNoCelular?: boolean;
  /** Título do grupo (DSGOV: cabeçalho agrupado): colunas seguidas com o mesmo grupo ficam sob uma célula só. */
  grupo?: string;
}

/** Célula da primeira linha do cabeçalho agrupado: um grupo (com quantas colunas cobre) ou uma coluna sem grupo. */
export type LkCelulaDoGrupo<T> = { grupo: string; colunas: number } | { coluna: LkColuna<T> };

/** Junta as colunas seguidas do mesmo grupo. Sem nenhum grupo, devolve `null` (cabeçalho de uma linha). */
export function gruposDeColunas<T>(colunas: LkColuna<T>[]): LkCelulaDoGrupo<T>[] | null {
  if (!colunas.some((c) => c.grupo)) return null;
  const celulas: LkCelulaDoGrupo<T>[] = [];
  for (const c of colunas) {
    const ultima = celulas.at(-1);
    if (!c.grupo) celulas.push({ coluna: c });
    else if (ultima && 'grupo' in ultima && ultima.grupo === c.grupo) ultima.colunas++;
    else celulas.push({ grupo: c.grupo, colunas: 1 });
  }
  return celulas;
}

export type LkOrdem = { chave: string; direcao: 'asc' | 'desc' } | null;

/** Célula personalizada: `<ng-template lkCelula="situacao" let-linha>...</ng-template>`. */
@Directive({ selector: 'ng-template[lkCelula]' })
export class LkCelula {
  readonly lkCelula = input.required<string>();
  readonly template = inject(TemplateRef);
}

/** Ordena uma cópia das linhas pela coluna (texto com acentos e números em ordem natural). */
export function ordenarLinhas<T>(linhas: T[], colunas: LkColuna<T>[], ordem: LkOrdem): T[] {
  if (!ordem) return linhas;
  const coluna = colunas.find((c) => c.chave === ordem.chave);
  if (!coluna) return linhas;
  const ler = coluna.valor ?? ((l: T) => (l as Record<string, unknown>)[coluna.chave]);
  const colator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });
  const sinal = ordem.direcao === 'asc' ? 1 : -1;
  return [...linhas].sort((a, b) => {
    const va = ler(a);
    const vb = ler(b);
    if (va === vb) return 0;
    if (va === null || va === undefined) return 1;
    if (vb === null || vb === undefined) return -1;
    if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * sinal;
    return colator.compare(String(va), String(vb)) * sinal;
  });
}

/** Próximo estado da ordem ao clicar no título: crescente → decrescente → sem ordem. */
export function proximaOrdem(atual: LkOrdem, chave: string): LkOrdem {
  if (!atual || atual.chave !== chave) return { chave, direcao: 'asc' };
  return atual.direcao === 'asc' ? { chave, direcao: 'desc' } : null;
}
