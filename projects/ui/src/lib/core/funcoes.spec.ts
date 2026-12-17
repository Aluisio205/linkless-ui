import { iniciais } from '@linkless/ui/avatar';
import { posicionarDica } from '@linkless/ui/dica';
import { conferirArquivo, tamanhoLegivel } from '@linkless/ui/envio';
import { paginasVisiveis, totalDePaginas } from '@linkless/ui/paginacao';
import { filtrarOpcoes, normalizar, proximoHabilitado } from '@linkless/ui/selecao';
import { ordenarLinhas, proximaOrdem } from '@linkless/ui/tabela';

describe('iniciais', () => {
  it('pega o primeiro e o último nome', () => {
    expect(iniciais('Ana Lúcia Souza')).toBe('AS');
    expect(iniciais('  ébano ')).toBe('É');
    expect(iniciais('')).toBe('');
  });
});

describe('opções da seleção', () => {
  const opcoes = [
    { valor: 1, rotulo: 'Matemática' },
    { valor: 2, rotulo: 'Português', desabilitada: true },
    { valor: 3, rotulo: 'Direito', descricao: 'Constitucional' }
  ];
  it('busca sem acento e sem caixa, também na descrição', () => {
    expect(normalizar(' MATEMÁTICA ')).toBe('matematica');
    expect(filtrarOpcoes(opcoes, 'matem').map((o) => o.valor)).toEqual([1]);
    expect(filtrarOpcoes(opcoes, 'constitu').map((o) => o.valor)).toEqual([3]);
    expect(filtrarOpcoes(opcoes, '')).toHaveLength(3);
  });
  it('as setas pulam as desabilitadas e param nas pontas', () => {
    expect(proximoHabilitado(opcoes, 0, 1)).toBe(2);
    expect(proximoHabilitado(opcoes, 2, -1)).toBe(0);
    expect(proximoHabilitado(opcoes, 2, 1)).toBe(2);
    expect(proximoHabilitado(opcoes, -1, 1)).toBe(0);
  });
});

describe('paginação', () => {
  it('mostra todas quando cabem', () => {
    expect(paginasVisiveis(2, 5)).toEqual([1, 2, 3, 4, 5]);
  });
  it('põe reticências dos dois lados no meio', () => {
    expect(paginasVisiveis(10, 20)).toEqual([1, '…', 9, 10, 11, '…', 20]);
  });
  it('perto do começo e do fim', () => {
    expect(paginasVisiveis(1, 20)).toEqual([1, 2, 3, 4, 5, '…', 20]);
    expect(paginasVisiveis(20, 20)).toEqual([1, '…', 16, 17, 18, 19, 20]);
  });
  it('sempre o mesmo número de caixas', () => {
    for (let p = 1; p <= 30; p++) expect(paginasVisiveis(p, 30)).toHaveLength(7);
  });
  it('total de páginas', () => {
    expect(totalDePaginas(0, 10)).toBe(1);
    expect(totalDePaginas(21, 10)).toBe(3);
    expect(paginasVisiveis(1, 0)).toEqual([]);
  });
});

describe('ordenação da tabela', () => {
  const colunas = [{ chave: 'nome', titulo: 'Nome', ordenavel: true }, { chave: 'n', titulo: 'N', ordenavel: true }];
  const linhas = [{ nome: 'Aula 10', n: 3 }, { nome: 'aula 2', n: null }, { nome: 'Ética', n: 1 }];
  it('texto em ordem natural e sem diferença de acento', () => {
    expect(ordenarLinhas(linhas, colunas, { chave: 'nome', direcao: 'asc' }).map((l) => l.nome)).toEqual(['aula 2', 'Aula 10', 'Ética']);
  });
  it('números e vazios por último', () => {
    expect(ordenarLinhas(linhas, colunas, { chave: 'n', direcao: 'desc' }).map((l) => l.n)).toEqual([3, 1, null]);
  });
  it('sem ordem devolve a lista como está', () => {
    expect(ordenarLinhas(linhas, colunas, null)).toBe(linhas);
  });
  it('clique no título: crescente, decrescente, sem ordem', () => {
    const a = proximaOrdem(null, 'nome');
    expect(a).toEqual({ chave: 'nome', direcao: 'asc' });
    const b = proximaOrdem(a, 'nome');
    expect(b).toEqual({ chave: 'nome', direcao: 'desc' });
    expect(proximaOrdem(b, 'nome')).toBeNull();
    expect(proximaOrdem(b, 'n')).toEqual({ chave: 'n', direcao: 'asc' });
  });
});

describe('arquivos do envio', () => {
  const pdf = { name: 'Edital.PDF', type: 'application/pdf', size: 2048 };
  it('confere extensão, tipo e curinga', () => {
    expect(conferirArquivo(pdf, '.pdf', null)).toBe('ok');
    expect(conferirArquivo(pdf, 'application/pdf', null)).toBe('ok');
    expect(conferirArquivo(pdf, 'image/*', null)).toBe('tipo');
    expect(conferirArquivo({ name: 'a.png', type: 'image/png', size: 1 }, 'image/*', null)).toBe('ok');
    expect(conferirArquivo(pdf, '', null)).toBe('ok');
  });
  it('confere o tamanho', () => {
    expect(conferirArquivo(pdf, '.pdf', 1024)).toBe('tamanho');
  });
  it('tamanho legível', () => {
    expect(tamanhoLegivel(500)).toBe('500 B');
    expect(tamanhoLegivel(1536)).toBe('1,5 KB');
    expect(tamanhoLegivel(20 * 1024 * 1024)).toBe('20 MB');
  });
});

describe('posição da dica', () => {
  const alvo = { top: 100, bottom: 120, left: 100, right: 160, width: 60, height: 20 } as DOMRect;
  const tela = { width: 400, height: 400 };
  it('em cima e centralizada', () => {
    expect(posicionarDica(alvo, { width: 80, height: 30 }, 'cima', tela)).toEqual({ top: 62, left: 90, posicao: 'cima', seta: 40 });
  });
  it('não sai da tela', () => {
    expect(posicionarDica({ ...alvo, left: 0, right: 20, width: 20 } as DOMRect, { width: 120, height: 30 }, 'cima', tela).left).toBe(4);
  });
  it('perto da borda direita fica dentro da área visível e a seta aponta para o elemento', () => {
    const r = posicionarDica({ ...alvo, left: 360, right: 396, width: 36 } as DOMRect, { width: 200, height: 30 }, 'cima', tela);
    expect(r.left).toBe(196);
    expect(r.left + 200).toBeLessThanOrEqual(396);
    expect(r.seta).toBe(182);
  });
  it('usa a área visível, não a largura da página (celular com algo mais largo que a tela)', () => {
    const r = posicionarDica({ ...alvo, left: 300, right: 380, width: 80 } as DOMRect, { width: 260, height: 50 }, 'cima', { x: 0, y: 0, width: 393, height: 800 });
    expect(r.left + 260).toBeLessThanOrEqual(393 - 4);
    const rolada = posicionarDica({ ...alvo, left: 500, right: 540, width: 40 } as DOMRect, { width: 100, height: 30 }, 'cima', { x: 300, y: 0, width: 393, height: 800 });
    expect(rolada.left).toBe(470);
  });
  it('troca de lado quando não cabe e cabe no oposto', () => {
    expect(posicionarDica({ ...alvo, top: 10, bottom: 30 } as DOMRect, { width: 80, height: 30 }, 'cima', tela).posicao).toBe('baixo');
    expect(posicionarDica({ ...alvo, left: 330, right: 390, width: 60 } as DOMRect, { width: 80, height: 30 }, 'direita', tela).posicao).toBe('esquerda');
    expect(posicionarDica(alvo, { width: 80, height: 30 }, 'baixo', tela).posicao).toBe('baixo');
  });
});
