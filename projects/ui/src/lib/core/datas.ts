/**
 * Datas e horas em texto, sem fuso: as datas são "AAAA-MM-DD" e as horas "HH:mm" (como nos campos nativos).
 * Usado pelo `lk-data` e pelo `lk-hora`.
 */

/** Ordem do dia e do mês no texto digitado: dia/mês/ano (pt-BR) ou mês/dia/ano (en). */
export type LkOrdemData = 'dma' | 'mda';

/** Um dia na grade do calendário. */
export interface LkDiaDaGrade {
  iso: string;
  dia: number;
  /** Faz parte do mês mostrado (os outros completam a primeira e a última semana). */
  doMes: boolean;
}

const dois = (n: number) => String(n).padStart(2, '0');

export function isoDaData(ano: number, mes: number, dia: number): string {
  return `${String(ano).padStart(4, '0')}-${dois(mes)}-${dois(dia)}`;
}

export function diasNoMes(ano: number, mes: number): number {
  return new Date(Date.UTC(ano, mes, 0)).getUTCDate();
}

/** Ano, mês (1 a 12) e dia de uma data ISO, ou null se não for uma data que existe. */
export function partesDaData(iso: string | null | undefined): { ano: number; mes: number; dia: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  if (!m) return null;
  const [ano, mes, dia] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (ano < 1 || mes < 1 || mes > 12 || dia < 1 || dia > diasNoMes(ano, mes)) return null;
  return { ano, mes, dia };
}

/** Data de hoje no fuso do aparelho. */
export function hojeIso(agora = new Date()): string {
  return isoDaData(agora.getFullYear(), agora.getMonth() + 1, agora.getDate());
}

export function somarDias(iso: string, dias: number): string {
  const p = partesDaData(iso)!;
  const d = new Date(Date.UTC(p.ano, p.mes - 1, p.dia + dias));
  return isoDaData(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
}

/** Soma meses mantendo o dia (31/01 + 1 mês = 28 ou 29/02). */
export function somarMeses(iso: string, meses: number): string {
  const p = partesDaData(iso)!;
  const total = p.ano * 12 + (p.mes - 1) + meses;
  const ano = Math.floor(total / 12);
  const mes = (total % 12) + 1;
  return isoDaData(ano, mes, Math.min(p.dia, diasNoMes(ano, mes)));
}

/** Mesma data em outro mês e ano (o dia é ajustado ao fim do mês). */
export function mudarMesAno(iso: string, ano: number, mes: number): string {
  const p = partesDaData(iso)!;
  return isoDaData(ano, mes, Math.min(p.dia, diasNoMes(ano, mes)));
}

/** Dia da semana (0 = domingo). */
export function diaDaSemana(iso: string): number {
  const p = partesDaData(iso)!;
  return new Date(Date.UTC(p.ano, p.mes - 1, p.dia)).getUTCDay();
}

/** As 6 semanas (42 dias) que mostram o mês, começando no domingo. */
export function gradeDoMes(ano: number, mes: number): LkDiaDaGrade[] {
  const primeiro = isoDaData(ano, mes, 1);
  const inicio = somarDias(primeiro, -diaDaSemana(primeiro));
  return Array.from({ length: 42 }, (_, i) => {
    const iso = somarDias(inicio, i);
    const p = partesDaData(iso)!;
    return { iso, dia: p.dia, doMes: p.mes === mes && p.ano === ano };
  });
}

/** A data está entre o mínimo e o máximo (cada um opcional). */
export function dentroDoLimite(iso: string, minimo?: string | null, maximo?: string | null): boolean {
  return (!minimo || iso >= minimo) && (!maximo || iso <= maximo);
}

/** Leva a data para dentro do mínimo e do máximo. */
export function prenderNoLimite(iso: string, minimo?: string | null, maximo?: string | null): string {
  if (minimo && iso < minimo) return minimo;
  if (maximo && iso > maximo) return maximo;
  return iso;
}

/** Máscara da data enquanto digita: só números, com as barras ("1612" → "16/12"). */
export function mascararData(texto: string): string {
  const d = texto.replace(/\D/g, '').slice(0, 8);
  return [d.slice(0, 2), d.slice(2, 4), d.slice(4)].filter(Boolean).join('/');
}

/** Data digitada completa ("16/12/2026") em ISO, ou null se faltar algo ou não existir. */
export function lerData(texto: string, ordem: LkOrdemData): string | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(texto.trim());
  if (!m) return null;
  const [a, b, ano] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const [dia, mes] = ordem === 'dma' ? [a, b] : [b, a];
  const iso = isoDaData(ano, mes, dia);
  return partesDaData(iso) ? iso : null;
}

export function formatarData(iso: string, ordem: LkOrdemData): string {
  const p = partesDaData(iso);
  if (!p) return '';
  return ordem === 'dma' ? `${dois(p.dia)}/${dois(p.mes)}/${p.ano}` : `${dois(p.mes)}/${dois(p.dia)}/${p.ano}`;
}

/** Máscara da hora enquanto digita ("830" → "83:0", "0830" → "08:30"). */
export function mascararHora(texto: string): string {
  const d = texto.replace(/\D/g, '').slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}:${d.slice(2)}` : d;
}

/** Hora digitada completa ("08:30") em "HH:mm", ou null. */
export function lerHora(texto: string): string | null {
  const m = /^(\d{2}):(\d{2})$/.exec(texto.trim());
  if (!m) return null;
  const [h, min] = [Number(m[1]), Number(m[2])];
  return h <= 23 && min <= 59 ? `${dois(h)}:${dois(min)}` : null;
}

/** Hora e minutos de "HH:mm" (ou null). */
export function partesDaHora(hora: string | null | undefined): { hora: number; minuto: number } | null {
  const v = lerHora(hora ?? '');
  return v ? { hora: Number(v.slice(0, 2)), minuto: Number(v.slice(3)) } : null;
}

/**
 * Sobe ou desce a hora ou os minutos, dando a volta (23 → 0, 59 → 0).
 * Nos minutos anda de `passo` em `passo`, parando nos múltiplos dele.
 */
export function ajustarHora(hora: string, parte: 'hora' | 'minuto', sentido: 1 | -1, passo = 1): string {
  const p = partesDaHora(hora) ?? { hora: 0, minuto: 0 };
  if (parte === 'hora') return `${dois((p.hora + sentido + 24) % 24)}:${dois(p.minuto)}`;
  const s = Math.max(1, Math.min(59, Math.floor(passo)));
  const base = sentido > 0 ? Math.floor(p.minuto / s) * s + s : Math.ceil(p.minuto / s) * s - s;
  return `${dois(p.hora)}:${dois(((base % 60) + 60) % 60)}`;
}

/** Hora atual ("HH:mm"), com os minutos arredondados para baixo no passo. */
export function horaAgora(passo = 1, agora = new Date()): string {
  const s = Math.max(1, Math.floor(passo));
  return `${dois(agora.getHours())}:${dois(Math.floor(agora.getMinutes() / s) * s)}`;
}
