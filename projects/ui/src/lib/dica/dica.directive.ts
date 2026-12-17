import { ApplicationRef, ComponentRef, Directive, ElementRef, EnvironmentInjector, OnDestroy, createComponent, inject, input } from '@angular/core';
import { lkId } from '@linkless/ui/core';
import { LkDicaBalao } from './dica.component';

export type LkDicaPosicao = 'cima' | 'baixo' | 'esquerda' | 'direita';
export type LkDicaTipo = 'neutra' | 'info' | 'sucesso' | 'aviso' | 'perigo';

/** Área da tela que a pessoa vê, nas coordenadas do `position: fixed`. */
export interface LkAreaVisivel {
  width: number;
  height: number;
  x?: number;
  y?: number;
}

/**
 * Área visível de verdade. No celular, quando algo na página é mais largo que a tela,
 * o `innerWidth` passa a ser a largura da página inteira e a dica ia parar fora da tela.
 */
export function areaVisivel(): LkAreaVisivel {
  const vv = typeof visualViewport === 'undefined' ? null : visualViewport;
  if (vv) return { x: vv.offsetLeft, y: vv.offsetTop, width: vv.width, height: vv.height };
  const raiz = document.documentElement;
  return { width: raiz.clientWidth || innerWidth, height: raiz.clientHeight || innerHeight };
}

const OPOSTA: Record<LkDicaPosicao, LkDicaPosicao> = { cima: 'baixo', baixo: 'cima', esquerda: 'direita', direita: 'esquerda' };
const MARGEM = 4;

/**
 * Calcula onde o balão fica em volta do elemento, sem sair da área visível: troca de lado quando
 * não cabe no pedido e cabe no oposto, e devolve onde a seta aponta (`seta`, a partir do canto do balão).
 */
export function posicionarDica(alvo: DOMRect, balao: { width: number; height: number }, posicao: LkDicaPosicao, tela: LkAreaVisivel, distancia = 8) {
  const x0 = tela.x ?? 0;
  const y0 = tela.y ?? 0;
  const x1 = x0 + tela.width;
  const y1 = y0 + tela.height;
  const cabe = (p: LkDicaPosicao) =>
    p === 'cima' ? alvo.top - balao.height - distancia >= y0 + MARGEM
    : p === 'baixo' ? alvo.bottom + balao.height + distancia <= y1 - MARGEM
    : p === 'esquerda' ? alvo.left - balao.width - distancia >= x0 + MARGEM
    : alvo.right + balao.width + distancia <= x1 - MARGEM;
  const lado = !cabe(posicao) && cabe(OPOSTA[posicao]) ? OPOSTA[posicao] : posicao;
  let top: number;
  let left: number;
  if (lado === 'cima' || lado === 'baixo') {
    left = alvo.left + alvo.width / 2 - balao.width / 2;
    top = lado === 'cima' ? alvo.top - balao.height - distancia : alvo.bottom + distancia;
  } else {
    top = alvo.top + alvo.height / 2 - balao.height / 2;
    left = lado === 'esquerda' ? alvo.left - balao.width - distancia : alvo.right + distancia;
  }
  top = Math.max(y0 + MARGEM, Math.min(top, y1 - balao.height - MARGEM));
  left = Math.max(x0 + MARGEM, Math.min(left, x1 - balao.width - MARGEM));
  const horizontal = lado === 'cima' || lado === 'baixo';
  const centro = horizontal ? alvo.left + alvo.width / 2 - left : alvo.top + alvo.height / 2 - top;
  const tamanho = horizontal ? balao.width : balao.height;
  const seta = Math.round(Math.max(10, Math.min(centro, tamanho - 10)));
  return { top, left, posicao: lado, seta };
}

/**
 * Dica (DSGOV: Tooltip): `<button lkDica="Questões de 1 a 50">`. Aparece no mouse e no foco do teclado, some no Esc.
 * Para textos importantes, prefira deixá-los visíveis na tela: a dica não aparece no toque.
 * `lkDicaTipo` colore o balão (info, sucesso, aviso, perigo); `lkDicaTempo` (ms) a esconde sozinha.
 * Para conteúdo rico (título, ícone, imagem, botões), use o `lk-popover`.
 */
@Directive({
  selector: '[lkDica]',
  host: {
    '(mouseenter)': 'mostrar()',
    '(focusin)': 'mostrar()',
    '(mouseleave)': 'esconder()',
    '(focusout)': 'esconder()',
    '(keydown.escape)': 'esconder()',
    '[attr.aria-describedby]': 'balao ? id : null'
  }
})
export class LkDica implements OnDestroy {
  readonly lkDica = input('');
  readonly lkDicaPosicao = input<LkDicaPosicao>('cima');
  readonly lkDicaTipo = input<LkDicaTipo>('neutra');
  readonly lkDicaTempo = input<number | null>(null);
  private relogio: ReturnType<typeof setTimeout> | null = null;
  private readonly elemento = inject(ElementRef<HTMLElement>);
  private readonly app = inject(ApplicationRef);
  private readonly injetor = inject(EnvironmentInjector);
  protected readonly id = lkId('dica');
  protected balao: ComponentRef<LkDicaBalao> | null = null;

  mostrar(): void {
    if (this.balao || !this.lkDica()) return;
    this.balao = createComponent(LkDicaBalao, { environmentInjector: this.injetor });
    this.balao.setInput('texto', this.lkDica());
    this.balao.setInput('id', this.id);
    this.app.attachView(this.balao.hostView);
    const no = this.balao.location.nativeElement as HTMLElement;
    const tela = areaVisivel();
    // Mede o balão já no canto e com a largura que cabe, para o tamanho medido ser o final.
    no.style.top = '0px';
    no.style.left = '0px';
    no.style.maxWidth = `${Math.min(260, tela.width - 2 * MARGEM)}px`;
    this.balao.setInput('posicao', this.lkDicaPosicao());
    document.body.appendChild(no);
    this.balao.changeDetectorRef.detectChanges();
    const { top, left, posicao, seta } = posicionarDica(this.elemento.nativeElement.getBoundingClientRect(), no.getBoundingClientRect(), this.lkDicaPosicao(), tela);
    this.balao.setInput('posicao', posicao);
    this.balao.changeDetectorRef.detectChanges();
    no.style.top = `${top}px`;
    no.style.left = `${left}px`;
    no.style.setProperty('--seta', `${seta}px`);
    const tempo = this.lkDicaTempo();
    if (tempo) this.relogio = setTimeout(() => this.esconder(), tempo);
  }

  esconder(): void {
    if (this.relogio) clearTimeout(this.relogio);
    this.relogio = null;
    if (!this.balao) return;
    this.app.detachView(this.balao.hostView);
    this.balao.destroy();
    this.balao = null;
  }

  ngOnDestroy(): void {
    this.esconder();
  }
}
