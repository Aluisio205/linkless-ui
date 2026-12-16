/** Tamanho legível: 1536 → "1,5 KB". */
export function tamanhoLegivel(bytes: number, locale = 'pt-BR'): string {
  const unidades = ['B', 'KB', 'MB', 'GB'];
  let v = bytes;
  let u = 0;
  while (v >= 1024 && u < unidades.length - 1) { v /= 1024; u++; }
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: u === 0 ? 0 : 1 }).format(v)} ${unidades[u]}`;
}

/** Confere o arquivo com o `accept` do input (".pdf,image/*") e o limite de tamanho. */
export function conferirArquivo(arquivo: { name: string; type: string; size: number }, aceitar: string, maxBytes: number | null): 'ok' | 'tipo' | 'tamanho' {
  if (aceitar.trim()) {
    const regras = aceitar.split(',').map((r) => r.trim().toLowerCase()).filter(Boolean);
    const nome = arquivo.name.toLowerCase();
    const tipo = arquivo.type.toLowerCase();
    const ok = regras.some((r) => (r.startsWith('.') ? nome.endsWith(r) : r.endsWith('/*') ? tipo.startsWith(r.slice(0, -1)) : tipo === r));
    if (!ok) return 'tipo';
  }
  if (maxBytes !== null && arquivo.size > maxBytes) return 'tamanho';
  return 'ok';
}
