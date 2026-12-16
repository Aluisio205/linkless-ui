import { ChangeDetectionStrategy, Component, computed, effect, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  LkAba, LkAbas, LkAcordeao, LkAcordeaoItem, LkAreaDeTexto, LkAssistente, LkAssistentePasso, LkAvatar, LkAvisoDeCookies,
  LkBotao, LkBotaoMagico, LkCabecalho, LkCaixaDeSelecao, LkCampo, LkCarregamento, LkCarrossel, LkCarrosselSlide, LkCartao,
  LkCelula, LkColuna, LkData, LkDataHora, LkDica, LkDivisor, LkEntrar, LkEnvio, LkGrupoRadio, LkHora, LkInterruptor, LkItem, LkLinksDeAtalho,
  LkLista, LkMenu, LkMenuItem, LkMensagem, LkModal, LkNotificacao, LkNotificacaoItem, LkOpcao, LkPaginacao, LkPasso, LkPassos,
  LkRadio, LkRodape, LkRodapeColuna, LkSelecao, LkSobreposicao, LkTabela, LkTag, LkTrilha, LkTrilhaItem, LkUsuario,
  hojeIso
} from '@linkless/ui';
import { idiomaDoCatalogo } from './preferencias';

interface Bloco {
  bloco: string;
  peso: number;
  pontos: number;
  minimo: number;
}

/** Catálogo da Linkless UI: uma seção por componente, com tema, marca e idioma trocáveis no topo. */
@Component({
  selector: 'cat-root',
  imports: [
    ReactiveFormsModule,
    LkAba, LkAbas, LkAcordeao, LkAcordeaoItem, LkAreaDeTexto, LkAssistente, LkAssistentePasso, LkAvatar, LkAvisoDeCookies,
    LkBotao, LkBotaoMagico, LkCabecalho, LkCaixaDeSelecao, LkCampo, LkCarregamento, LkCarrossel, LkCarrosselSlide, LkCartao,
    LkCelula, LkData, LkDataHora, LkDica, LkDivisor, LkEntrar, LkEnvio, LkGrupoRadio, LkHora, LkInterruptor, LkItem, LkLinksDeAtalho, LkLista,
    LkMenu, LkMensagem, LkModal, LkNotificacao, LkPaginacao, LkPassos, LkRadio, LkRodape, LkSelecao, LkSobreposicao, LkTabela,
    LkTag, LkTrilha
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  readonly idioma = idiomaDoCatalogo;
  readonly escuro = signal(false);
  readonly reserva = signal(false);
  readonly menuAberto = signal(false);
  readonly modalAberta = signal(false);
  readonly sobreposicao = signal(false);
  readonly cookies = signal(false);
  readonly carregando = signal(false);
  readonly progresso = signal(40);
  readonly pagina = signal(2);
  readonly porPagina = signal(10);
  readonly passo = signal(1);
  readonly aba = signal<string | number>('estudos');
  readonly usuario = signal<LkUsuario | null>({ nome: 'Ana Souza', email: 'ana@exemplo.com' });
  readonly materia = signal<unknown>(null);
  readonly materias = signal<unknown>(['dir']);
  readonly alternativas = signal<unknown>(5);
  readonly lembretes = signal(true);
  readonly desconta = signal(true);
  readonly data = signal('2027-03-15');
  readonly hora = signal('08:30');
  readonly hoje = hojeIso();
  readonly inscricao = signal('');
  readonly dataHora = signal('2027-03-15T08:30');
  readonly obs = signal('');
  readonly arquivos = signal<File[]>([]);
  readonly etapaValida = signal(true);
  readonly mensagemVisivel = signal(true);
  readonly tagsMaterias = signal(['Português', 'Direito', 'Matemática']);
  readonly selecionadas = signal<Bloco[]>([]);

  readonly email = new FormControl('pessoa@', [Validators.required, Validators.email]);
  readonly emailErro = computed(() => (this.emailInvalido() ? 'erro' : 'sucesso'));
  private readonly emailInvalido = signal(true);

  readonly componentes = [
    'Acordeão', 'Avatar', 'Trilha', 'Botão', 'Cartão', 'Carrossel', 'Caixa de seleção', 'Aviso de cookies', 'Data e hora',
    'Divisor', 'Rodapé', 'Cabeçalho', 'Campo', 'Item', 'Lista', 'Carregamento', 'Botão mágico', 'Menu', 'Mensagem', 'Modal',
    'Notificação', 'Paginação', 'Radio', 'Sobreposição', 'Seleção', 'Entrar', 'Links de atalho', 'Passos', 'Interruptor', 'Abas',
    'Tabela', 'Tag', 'Área de texto', 'Dica', 'Envio', 'Assistente'
  ];
  readonly ancora = (nome: string) => nome.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/\s+/g, '-');

  readonly menu: LkMenuItem[] = [
    { rotulo: 'Começar', href: '#comecar' },
    { rotulo: 'Fundamentos', filhos: [{ rotulo: 'Cores', href: '#cores' }, { rotulo: 'Tipografia', href: '#tipografia' }] },
    { rotulo: 'Componentes', selo: 36, filhos: this.componentes.map((c) => ({ rotulo: c, href: '#' + this.ancora(c) })) }
  ];
  readonly trilha: LkTrilhaItem[] = [{ rotulo: 'Início', href: '#' }, { rotulo: 'Concursos', href: '#' }, { rotulo: 'CGU 2026', href: '#' }, { rotulo: 'Gabarito' }];
  readonly opcoes: LkOpcao[] = [
    { valor: 'por', rotulo: 'Língua Portuguesa' },
    { valor: 'dir', rotulo: 'Direito Constitucional', descricao: 'P1 · Conhecimentos básicos' },
    { valor: 'adm', rotulo: 'Direito Administrativo' },
    { valor: 'mat', rotulo: 'Matemática', desabilitada: true },
    { valor: 'aud', rotulo: 'Auditoria Governamental', descricao: 'P3 · Específicos' },
    { valor: 'leg', rotulo: 'Legislação Específica: Lei Orgânica do Distrito Federal e Regimento Interno da Câmara Legislativa' }
  ];
  readonly passos: LkPasso[] = [{ rotulo: 'Dados' }, { rotulo: 'Matérias' }, { rotulo: 'Cronograma', descricao: '12 datas' }, { rotulo: 'Gabaritos' }];
  readonly colunas: LkColuna<Bloco>[] = [
    { chave: 'bloco', titulo: 'Bloco', ordenavel: true },
    { chave: 'peso', titulo: 'Peso', alinhamento: 'direita', esconderNoCelular: true },
    { chave: 'pontos', titulo: 'Pontos', ordenavel: true, alinhamento: 'direita' },
    { chave: 'minimo', titulo: 'Mínimo', alinhamento: 'direita' },
    { chave: 'situacao', titulo: 'Situação', valor: (l) => (l.pontos >= l.minimo ? 'ok' : 'abaixo') }
  ];
  readonly linhas: Bloco[] = [
    { bloco: 'P1 Conhecimentos básicos', peso: 1, pontos: 28, minimo: 8 },
    { bloco: 'P2 Complementares', peso: 1, pontos: 12, minimo: 13 },
    { bloco: 'P3 Específicos', peso: 2, pontos: 82, minimo: 54 }
  ];
  readonly notificacoes = signal<LkNotificacaoItem[]>([
    { id: 1, titulo: 'Gabarito definitivo publicado', texto: 'CGU 2026 · Auditor', quando: 'há 5 min' },
    { id: 2, titulo: 'Prova em 7 dias', texto: 'Domingo, 15/03, às 8h', quando: 'hoje' },
    { id: 3, titulo: 'Você estudou 2h10 ontem', quando: 'ontem', lida: true }
  ]);
  readonly rodape: LkRodapeColuna[] = [
    { titulo: 'Produto', links: [{ rotulo: 'Concursos', href: '#' }, { rotulo: 'Gestão de saúde', href: '#' }] },
    { titulo: 'Lib', links: [{ rotulo: 'GitHub', href: 'https://github.com/Aluisio205/linkless-ui' }, { rotulo: 'npm', href: 'https://www.npmjs.com/package/@linkless/ui' }] },
    { titulo: 'Base', links: [{ rotulo: 'Padrão Digital de Governo', href: 'https://www.gov.br/ds/' }] }
  ];
  readonly Math = Math;
  readonly cores = ['fundo', 'superficie', 'superficie-2', 'borda', 'texto', 'texto-2', 'texto-3', 'primaria', 'primaria-suave', 'destaque', 'sucesso', 'aviso', 'perigo', 'info'];

  constructor() {
    effect(() => {
      const raiz = document.documentElement;
      raiz.dataset['lkTema'] = this.escuro() ? 'escuro' : 'claro';
      if (this.reserva()) raiz.dataset['lkMarca'] = 'reserva';
      else delete raiz.dataset['lkMarca'];
      raiz.lang = this.idioma();
    });
    this.email.statusChanges.subscribe(() => this.emailInvalido.set(this.email.invalid));
  }

  simularCarregamento(): void {
    this.carregando.set(true);
    setTimeout(() => this.carregando.set(false), 1500);
  }

  removerTag(t: string): void {
    this.tagsMaterias.update((l) => l.filter((x) => x !== t));
  }

  marcarLidas(): void {
    this.notificacoes.update((l) => l.map((n) => ({ ...n, lida: true })));
  }

  ler(n: LkNotificacaoItem): void {
    this.notificacoes.update((l) => l.map((x) => (x.id === n.id ? { ...x, lida: true } : x)));
  }
}
