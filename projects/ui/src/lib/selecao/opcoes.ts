/** Uma opção da seleção. */
export interface LkOpcao<T = unknown> {
  valor: T;
  rotulo: string;
  descricao?: string;
  desabilitada?: boolean;
}

/** Tira acentos e caixa para comparar ("Matemática" acha "matematica"). */
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR').trim();
}

/** Opções cujo rótulo ou descrição contém o termo (sem acento nem caixa). */
export function filtrarOpcoes<T>(opcoes: LkOpcao<T>[], termo: string): LkOpcao<T>[] {
  const t = normalizar(termo);
  if (!t) return opcoes;
  return opcoes.filter((o) => normalizar(o.rotulo).includes(t) || (o.descricao ? normalizar(o.descricao).includes(t) : false));
}

/** Próximo índice habilitado ao andar com as setas (para em cima e embaixo). */
export function proximoHabilitado<T>(opcoes: LkOpcao<T>[], atual: number, passo: 1 | -1): number {
  for (let i = atual + passo; i >= 0 && i < opcoes.length; i += passo) {
    if (!opcoes[i].desabilitada) return i;
  }
  return atual;
}
