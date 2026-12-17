import { InjectionToken, Signal, computed, inject, isSignal, signal } from '@angular/core';
import type { LkOrdemData } from './datas';

/** Idiomas que a lib traz prontos. */
export type LkIdioma = 'pt-BR' | 'en';

/** Todos os textos que os componentes mostram ou leem para leitores de tela. */
export interface LkTextos {
  fechar: string;
  carregando: string;
  anterior: string;
  proxima: string;
  paginacao: string;
  pagina: (n: number) => string;
  paginaRotulo: string;
  irParaPagina: string;
  deTotal: (n: number) => string;
  itensPorPagina: string;
  intervalo: (inicio: number, fim: number, total: number) => string;
  voltar: string;
  avancar: string;
  concluir: string;
  abrirMenu: string;
  fecharMenu: string;
  menu: string;
  maisAcoes: string;
  irParaConteudo: string;
  irParaMenu: string;
  irParaRodape: string;
  atalhos: string;
  aceitar: string;
  recusar: string;
  arrasteArquivos: string;
  escolherArquivos: string;
  ou: string;
  remover: string;
  arquivoGrande: (nome: string, limite: string) => string;
  tipoNaoAceito: (nome: string) => string;
  selecione: string;
  buscar: string;
  nenhumResultado: string;
  selecionados: (n: number) => string;
  selecionarTodos: string;
  semDados: string;
  ordenarPor: (coluna: string) => string;
  notificacoes: string;
  marcarComoLidas: string;
  nenhumaNotificacao: string;
  naoLidas: (n: number) => string;
  entrar: string;
  sair: string;
  slideAnterior: string;
  proximoSlide: string;
  slide: (n: number, total: number) => string;
  obrigatorio: string;
  caracteres: (n: number, max: number) => string;
  passo: (n: number, total: number) => string;
  mostrarSenha: string;
  ocultarSenha: string;
  limpar: string;
  voceEstaAqui: string;
  mais: string;
  /** Ordem do dia e do mês nas datas digitadas. */
  formatoData: LkOrdemData;
  exemploData: string;
  exemploHora: string;
  abrirCalendario: string;
  mesAnterior: string;
  proximoMes: string;
  mes: string;
  ano: string;
  meses: string[];
  /** Domingo primeiro. */
  diasDaSemana: string[];
  diasDaSemanaCurtos: string[];
  dataPorExtenso: (dia: number, mes: number, ano: number) => string;
  hoje: string;
  mostrarMais: string;
  mostrarMenos: string;
  de: string;
  ate: string;
  escolhaOInicio: string;
  escolhaOFim: string;
  abrirRelogio: string;
  hora: string;
  minutos: string;
  aumentar: (parte: string) => string;
  diminuir: (parte: string) => string;
}

const LK_MESES_PT = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const LK_MESES_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const LK_TEXTOS_PT: LkTextos = {
  fechar: 'Fechar',
  carregando: 'Carregando…',
  anterior: 'Anterior',
  proxima: 'Próxima',
  paginacao: 'Paginação',
  pagina: (n) => `Página ${n}`,
  paginaRotulo: 'Página',
  irParaPagina: 'Ir para a página',
  deTotal: (n) => `de ${n}`,
  itensPorPagina: 'Itens por página',
  intervalo: (i, f, t) => `${i}–${f} de ${t}`,
  voltar: 'Voltar',
  avancar: 'Avançar',
  concluir: 'Concluir',
  abrirMenu: 'Abrir menu',
  fecharMenu: 'Fechar menu',
  menu: 'Menu',
  maisAcoes: 'Mais ações',
  irParaConteudo: 'Ir para o conteúdo',
  irParaMenu: 'Ir para o menu',
  irParaRodape: 'Ir para o rodapé',
  atalhos: 'Atalhos',
  aceitar: 'Aceitar',
  recusar: 'Recusar',
  arrasteArquivos: 'Arraste os arquivos aqui',
  escolherArquivos: 'escolha os arquivos',
  ou: 'ou',
  remover: 'Remover',
  arquivoGrande: (n, l) => `"${n}" passa de ${l}.`,
  tipoNaoAceito: (n) => `"${n}" não é de um tipo aceito.`,
  selecione: 'Selecione',
  buscar: 'Buscar',
  nenhumResultado: 'Nenhum resultado',
  selecionados: (n) => (n === 1 ? '1 selecionado' : `${n} selecionados`),
  selecionarTodos: 'Selecionar todos',
  semDados: 'Nada para mostrar',
  ordenarPor: (c) => `Ordenar por ${c}`,
  notificacoes: 'Notificações',
  marcarComoLidas: 'Marcar todas como lidas',
  nenhumaNotificacao: 'Nenhuma notificação',
  naoLidas: (n) => (n === 1 ? '1 não lida' : `${n} não lidas`),
  entrar: 'Entrar',
  sair: 'Sair',
  slideAnterior: 'Slide anterior',
  proximoSlide: 'Próximo slide',
  slide: (n, t) => `Slide ${n} de ${t}`,
  obrigatorio: 'obrigatório',
  caracteres: (n, m) => `${n} de ${m} caracteres`,
  passo: (n, t) => `Passo ${n} de ${t}`,
  mostrarSenha: 'Mostrar senha',
  ocultarSenha: 'Ocultar senha',
  limpar: 'Limpar',
  voceEstaAqui: 'Você está aqui',
  mais: 'Mais',
  formatoData: 'dma',
  exemploData: 'dd/mm/aaaa',
  exemploHora: 'hh:mm',
  abrirCalendario: 'Abrir o calendário',
  mesAnterior: 'Mês anterior',
  proximoMes: 'Próximo mês',
  mes: 'Mês',
  ano: 'Ano',
  meses: LK_MESES_PT,
  diasDaSemana: ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'],
  diasDaSemanaCurtos: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
  dataPorExtenso: (d, m, a) => `${d} de ${LK_MESES_PT[m - 1].toLowerCase()} de ${a}`,
  hoje: 'hoje',
  mostrarMais: 'Mostrar mais',
  mostrarMenos: 'Mostrar menos',
  de: 'De',
  ate: 'até',
  escolhaOInicio: 'Escolha o primeiro dia',
  escolhaOFim: 'Agora escolha o último dia',
  abrirRelogio: 'Escolher a hora',
  hora: 'Hora',
  minutos: 'Minutos',
  aumentar: (p) => `Aumentar ${p.toLowerCase()}`,
  diminuir: (p) => `Diminuir ${p.toLowerCase()}`
};

export const LK_TEXTOS_EN: LkTextos = {
  fechar: 'Close',
  carregando: 'Loading…',
  anterior: 'Previous',
  proxima: 'Next',
  paginacao: 'Pagination',
  pagina: (n) => `Page ${n}`,
  paginaRotulo: 'Page',
  irParaPagina: 'Go to page',
  deTotal: (n) => `of ${n}`,
  itensPorPagina: 'Items per page',
  intervalo: (i, f, t) => `${i}–${f} of ${t}`,
  voltar: 'Back',
  avancar: 'Next',
  concluir: 'Finish',
  abrirMenu: 'Open menu',
  fecharMenu: 'Close menu',
  menu: 'Menu',
  maisAcoes: 'More actions',
  irParaConteudo: 'Skip to content',
  irParaMenu: 'Skip to menu',
  irParaRodape: 'Skip to footer',
  atalhos: 'Shortcuts',
  aceitar: 'Accept',
  recusar: 'Decline',
  arrasteArquivos: 'Drag files here',
  escolherArquivos: 'choose files',
  ou: 'or',
  remover: 'Remove',
  arquivoGrande: (n, l) => `"${n}" is larger than ${l}.`,
  tipoNaoAceito: (n) => `"${n}" is not an accepted type.`,
  selecione: 'Select',
  buscar: 'Search',
  nenhumResultado: 'No results',
  selecionados: (n) => `${n} selected`,
  selecionarTodos: 'Select all',
  semDados: 'Nothing to show',
  ordenarPor: (c) => `Sort by ${c}`,
  notificacoes: 'Notifications',
  marcarComoLidas: 'Mark all as read',
  nenhumaNotificacao: 'No notifications',
  naoLidas: (n) => `${n} unread`,
  entrar: 'Sign in',
  sair: 'Sign out',
  slideAnterior: 'Previous slide',
  proximoSlide: 'Next slide',
  slide: (n, t) => `Slide ${n} of ${t}`,
  obrigatorio: 'required',
  caracteres: (n, m) => `${n} of ${m} characters`,
  passo: (n, t) => `Step ${n} of ${t}`,
  mostrarSenha: 'Show password',
  ocultarSenha: 'Hide password',
  limpar: 'Clear',
  voceEstaAqui: 'You are here',
  mais: 'More',
  formatoData: 'mda',
  exemploData: 'mm/dd/yyyy',
  exemploHora: 'hh:mm',
  abrirCalendario: 'Open calendar',
  mesAnterior: 'Previous month',
  proximoMes: 'Next month',
  mes: 'Month',
  ano: 'Year',
  meses: LK_MESES_EN,
  diasDaSemana: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  diasDaSemanaCurtos: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  dataPorExtenso: (d, m, a) => `${LK_MESES_EN[m - 1]} ${d}, ${a}`,
  hoje: 'today',
  mostrarMais: 'Show more',
  mostrarMenos: 'Show less',
  de: 'From',
  ate: 'to',
  escolhaOInicio: 'Choose the first day',
  escolhaOFim: 'Now choose the last day',
  abrirRelogio: 'Choose the time',
  hora: 'Hour',
  minutos: 'Minutes',
  aumentar: (p) => `Increase ${p.toLowerCase()}`,
  diminuir: (p) => `Decrease ${p.toLowerCase()}`
};

/** Configuração da lib: idioma (fixo ou um signal, para trocar em tempo real) e textos próprios por cima. */
export interface LkConfiguracao {
  idioma?: LkIdioma | Signal<LkIdioma>;
  textos?: Partial<LkTextos> | Signal<Partial<LkTextos>>;
}

export const LK_CONFIGURACAO = new InjectionToken<LkConfiguracao>('LK_CONFIGURACAO');

/** Registra a configuração da lib (em `providers` da aplicação). */
export function provideLinklessUi(configuracao: LkConfiguracao = {}) {
  return [{ provide: LK_CONFIGURACAO, useValue: configuracao }];
}

const comoSignal = <T>(v: T | Signal<T>): Signal<T> => (isSignal(v) ? v : signal(v));

/** Textos do idioma atual, para usar dentro dos componentes. */
export function injetarTextos(): Signal<LkTextos> {
  const config = inject(LK_CONFIGURACAO, { optional: true }) ?? {};
  const idioma = comoSignal(config.idioma ?? 'pt-BR');
  const proprios = comoSignal(config.textos ?? {});
  return computed(() => ({ ...(idioma() === 'en' ? LK_TEXTOS_EN : LK_TEXTOS_PT), ...proprios() }));
}
