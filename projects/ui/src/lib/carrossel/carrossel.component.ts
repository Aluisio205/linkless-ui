import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, computed, contentChildren, effect, input, model, signal, viewChild } from '@angular/core';
import { injetarTextos } from '@linkless/ui/core';
import { LkCarrosselSlide } from './carrossel-slide.component';

/**
 * Carrossel (DSGOV: Carousel): slides com setas, bolinhas e arrastar no toque (rolagem com encaixe).
 * `circular`: do último volta ao primeiro pelas setas (e vice-versa). Slides com texto: `titulo` e `texto` no `lk-carrossel-slide`.
 * `automatico` (em ms) passa sozinho, para no mouse, no foco e com "reduzir movimento" do sistema.
 */
@Component({
  selector: 'lk-carrossel',
  templateUrl: './carrossel.component.html',
  styleUrl: './carrossel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-roledescription': 'carousel', role: 'region', '[attr.aria-label]': 'rotulo() || null', '(mouseenter)': 'pausado.set(true)', '(mouseleave)': 'pausado.set(false)', '(focusin)': 'pausado.set(true)', '(focusout)': 'pausado.set(false)' }
})
export class LkCarrossel {
  readonly rotulo = input('');
  readonly atual = model(0);
  readonly automatico = input<number | null>(null);
  readonly circular = input(false, { transform: booleanAttribute });
  readonly slides = contentChildren(LkCarrosselSlide, { read: ElementRef });
  protected readonly textos = injetarTextos();
  protected readonly pausado = signal(false);
  private readonly trilho = viewChild.required<ElementRef<HTMLElement>>('trilho');
  protected readonly total = computed(() => this.slides().length);

  constructor() {
    effect((limpar) => {
      const ms = this.automatico();
      const reduzir = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!ms || this.pausado() || reduzir || this.total() < 2) return;
      const t = setInterval(() => this.ir((this.atual() + 1) % this.total()), ms);
      limpar(() => clearInterval(t));
    });
    effect(() => {
      this.slides().forEach((s, i) => (s.nativeElement as HTMLElement).setAttribute('aria-label', this.textos().slide(i + 1, this.total())));
    });
  }

  anterior(): void {
    this.ir(this.circular() && this.atual() === 0 ? this.total() - 1 : this.atual() - 1);
  }

  proximo(): void {
    this.ir(this.circular() && this.atual() === this.total() - 1 ? 0 : this.atual() + 1);
  }

  ir(i: number): void {
    const alvo = Math.min(Math.max(0, i), this.total() - 1);
    const el = this.trilho().nativeElement;
    el.scrollTo({ left: alvo * el.clientWidth, behavior: 'smooth' });
    this.atual.set(alvo);
  }

  rolou(): void {
    const el = this.trilho().nativeElement;
    const i = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
    if (i !== this.atual()) this.atual.set(i);
  }
}
