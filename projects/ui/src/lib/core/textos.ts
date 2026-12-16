import { InjectionToken, Signal, computed, inject, isSignal, signal } from '@angular/core';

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
  itensPorPagina: string;
  intervalo: (inicio: number, fim: number, total: number) => string;
  voltar: string;
  avancar: string;
  concluir: string;
  abrirMenu: string;
  fecharMenu: string;
  menu: string;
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
}

export const LK_TEXTOS_PT: LkTextos = {
  fechar: 'Fechar',
  carregando: 'Carregando…',
  anterior: 'Anterior',
  proxima: 'Próxima',
  paginacao: 'Paginação',
  pagina: (n) => `Página ${n}`,
  itensPorPagina: 'Itens por página',
  intervalo: (i, f, t) => `${i}–${f} de ${t}`,
  voltar: 'Voltar',
  avancar: 'Avançar',
  concluir: 'Concluir',
  abrirMenu: 'Abrir menu',
  fecharMenu: 'Fechar menu',
  menu: 'Menu',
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
  mais: 'Mais'
};

export const LK_TEXTOS_EN: LkTextos = {
  fechar: 'Close',
  carregando: 'Loading…',
  anterior: 'Previous',
  proxima: 'Next',
  paginacao: 'Pagination',
  pagina: (n) => `Page ${n}`,
  itensPorPagina: 'Items per page',
  intervalo: (i, f, t) => `${i}–${f} of ${t}`,
  voltar: 'Back',
  avancar: 'Next',
  concluir: 'Finish',
  abrirMenu: 'Open menu',
  fecharMenu: 'Close menu',
  menu: 'Menu',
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
  mais: 'More'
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
