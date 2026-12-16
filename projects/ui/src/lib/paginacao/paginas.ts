/** Páginas a mostrar, com "…" onde pula: [1, '…', 4, 5, 6, '…', 20]. `vizinhas` = quantas de cada lado da atual. */
export function paginasVisiveis(atual: number, total: number, vizinhas = 1): (number | '…')[] {
  if (total <= 0) return [];
  const p = Math.min(Math.max(1, atual), total);
  const caixas = vizinhas * 2 + 5;
  if (total <= caixas) return Array.from({ length: total }, (_, i) => i + 1);
  let inicio = Math.max(2, p - vizinhas);
  let fim = Math.min(total - 1, p + vizinhas);
  if (p - vizinhas <= 3) { inicio = 2; fim = caixas - 2; }
  if (p + vizinhas >= total - 2) { inicio = total - (caixas - 3); fim = total - 1; }
  const meio = Array.from({ length: fim - inicio + 1 }, (_, i) => inicio + i);
  return [1, ...(inicio > 2 ? ['…' as const] : []), ...meio, ...(fim < total - 1 ? ['…' as const] : []), total];
}

/** Total de páginas para `total` itens com `porPagina` por página (no mínimo 1). */
export function totalDePaginas(total: number, porPagina: number): number {
  return Math.max(1, Math.ceil(total / Math.max(1, porPagina)));
}
