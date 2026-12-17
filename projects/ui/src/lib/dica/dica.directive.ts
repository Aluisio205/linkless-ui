import { ApplicationRef, ComponentRef, Directive, ElementRef, EnvironmentInjector, OnDestroy, createComponent, inject, input } from '@angular/core';
import { lkId } from '@linkless/ui/core';
import { LkDicaBalao } from './dica.component';

export type LkDicaPosicao = 'cima' | 'baixo' | 'esquerda' | 'direita';
export type LkDicaTipo = 'neutra' | 'info' | 'sucesso' | 'aviso' | 'perigo';

/** Calcula onde o balão fica em volta do elemento, sem sair da tela. */
export function posicionarDica(alvo: DOMRect, balao: { width: number; height: number }, posicao: LkDicaPosicao, tela: { width: number; height: number }, distancia = 8) {
  let top = 0;
  let left = 0;
  if (posicao === 'cima' || posicao === 'baixo') {
    left = alvo.left + alvo.width / 2 - balao.width / 2;
    top = posicao === 'cima' ? alvo.top - balao.height - distancia : alvo.bottom + distancia;
  } else {
    top = alvo.top + alvo.height / 2 - balao.height / 2;
    left = posicao === 'esquerda' ? alvo.left - balao.width - distancia : alvo.right + distancia;
  }
  return { top: Math.max(4, Math.min(top, tela.height - balao.height - 4)), left: Math.max(4, Math.min(left, tela.width - balao.width - 4)) };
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
    this.balao.setInput('posicao', this.lkDicaPosicao());
    this.balao.setInput('tipo', this.lkDicaTipo());
    this.app.attachView(this.balao.hostView);
    const no = this.balao.location.nativeElement as HTMLElement;
    document.body.appendChild(no);
    this.balao.changeDetectorRef.detectChanges();
    const { top, left } = posicionarDica(this.elemento.nativeElement.getBoundingClientRect(), no.getBoundingClientRect(), this.lkDicaPosicao(), { width: innerWidth, height: innerHeight });
    no.style.top = `${top}px`;
    no.style.left = `${left}px`;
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
