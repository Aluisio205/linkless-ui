import {
  afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, computed, effect, ElementRef, forwardRef, inject,
  input, signal, untracked, viewChild
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import {
  LkControle, LkDiaDaGrade, LkEstado, dentroDoLimite, formatarData, gradeDoMes, hojeIso, injetarTextos, lerData, lkId,
  mascararData, mostrarPainel, mudarMesAno, partesDaData, prenderNoLimite, somarDias, somarMeses
} from '@linkless/ui/core';
import { LkMensagem } from '@linkless/ui/mensagem';

/**
 * Data (DSGOV: Datetimepicker, tipo data). Campo com máscara (dd/mm/aaaa em português, mm/dd/yyyy em inglês)
 * e calendário próprio, igual em todos os navegadores. Valor em ISO: "2026-12-16" (vazio enquanto a data
 * digitada não estiver completa). Teclado no calendário: setas, Home/End, PageUp/PageDown (com Shift, um ano),
 * Enter e Esc; Alt+↓ no campo abre o calendário.
 */
@Component({
  selector: 'lk-data',
  imports: [LkMensagem],
  templateUrl: './data.component.html',
  styleUrl: './data.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LkData), multi: true }],
  host: { '[class]': 'classes()', '(document:pointerdown)': 'cliqueFora($event)', '(focusout)': 'saiuDoComponente($event)' }
})
export class LkData extends LkControle<string> {
  readonly rotulo = input('');
  readonly ajuda = input('');
  readonly placeholder = input<string | null>(null);
  readonly estado = input<LkEstado>('normal');
  readonly mensagem = input('');
  readonly obrigatorio = input(false, { transform: booleanAttribute });
  /** Primeira e última data que podem ser escolhidas no calendário (ISO). */
  readonly minimo = input<string | null>(null);
  readonly maximo = input<string | null>(null);
  readonly id = input(lkId('data'));

  protected readonly textos = injetarTextos();
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly campo = viewChild.required<ElementRef<HTMLInputElement>>('campo');
  private readonly moldura = viewChild.required<ElementRef<HTMLElement>>('moldura');
  private readonly painel = viewChild<ElementRef<HTMLElement>>('painel');

  readonly aberta = signal(false);
  /** O que está escrito no campo (pode ser uma data pela metade). */
  protected readonly texto = signal('');
  /** Dia com o foco no calendário; o mês mostrado é o dele. */
  protected readonly foco = signal(hojeIso());
  private focarDepois = false;

  protected readonly hoje = hojeIso();
  protected readonly idPainel = computed(() => `${this.id()}-calendario`);
  protected readonly ordem = computed(() => this.textos().formatoData);
  protected readonly visivel = computed(() => partesDaData(this.foco())!);
  protected readonly semanas = computed(() => {
    const { ano, mes } = this.visivel();
    const dias = gradeDoMes(ano, mes);
    return Array.from({ length: 6 }, (_, i) => dias.slice(i * 7, i * 7 + 7));
  });
  protected readonly podeVoltar = computed(() => {
    const min = this.minimo();
    const { ano, mes } = this.visivel();
    return !min || somarDias(`${String(ano).padStart(4, '0')}-${String(mes).padStart(2, '0')}-01`, -1) >= min;
  });
  protected readonly podeAvancar = computed(() => {
    const max = this.maximo();
    return !max || somarMeses(this.foco(), 1).slice(0, 7) + '-01' <= max;
  });
  protected readonly mostraMensagem = computed(() => this.estado() !== 'normal' && !!this.mensagem());
  readonly classes = computed(() => [this.estado(), this.inativo() ? 'inativo' : '', this.aberta() ? 'aberta' : ''].join(' '));

  constructor() {
    super();
    // Valor vindo de fora (ou troca de idioma): reescreve o campo, sem apagar uma data pela metade.
    effect(() => {
      const valor = this.value();
      const ordem = this.ordem();
      untracked(() => {
        if ((lerData(this.texto(), ordem) ?? '') !== valor) this.texto.set(valor ? formatarData(valor, ordem) : '');
      });
    });
    afterRenderEffect((aoLimpar) => {
      const painel = this.painel()?.nativeElement;
      if (!painel) return;
      aoLimpar(mostrarPainel(painel, this.moldura().nativeElement));
    });
    afterRenderEffect(() => {
      this.foco();
      if (!this.aberta() || !this.focarDepois) return;
      this.painel()?.nativeElement.querySelector<HTMLElement>('.dia[tabindex="0"]')?.focus();
    });
  }

  protected valorInicial(): string {
    return '';
  }

  digitar(evento: Event): void {
    const el = evento.target as HTMLInputElement;
    const texto = mascararData(el.value);
    el.value = texto;
    this.texto.set(texto);
    const iso = lerData(texto, this.ordem()) ?? '';
    if (iso !== this.value()) this.alterar(iso);
    if (iso) this.foco.set(iso);
  }

  teclarCampo(evento: KeyboardEvent): void {
    if (evento.key === 'ArrowDown' && evento.altKey) {
      evento.preventDefault();
      this.abrir(true);
    } else if (evento.key === 'Escape' && this.aberta()) {
      evento.preventDefault();
      this.fechar();
    }
  }

  alternar(): void {
    if (this.aberta()) this.fechar(true);
    else this.abrir(true);
  }

  abrir(focar = false): void {
    if (this.inativo()) return;
    const v = this.value();
    this.foco.set(partesDaData(v) ? v : prenderNoLimite(this.hoje, this.minimo(), this.maximo()));
    this.focarDepois = focar;
    this.aberta.set(true);
  }

  fechar(devolverFoco = false): void {
    if (!this.aberta()) return;
    this.aberta.set(false);
    this.focarDepois = false;
    if (devolverFoco) this.campo().nativeElement.focus();
    else this.tocar();
  }

  permitido(iso: string): boolean {
    return dentroDoLimite(iso, this.minimo(), this.maximo());
  }

  escolher(dia: LkDiaDaGrade): void {
    if (!this.permitido(dia.iso)) return;
    this.texto.set(formatarData(dia.iso, this.ordem()));
    this.alterar(dia.iso);
    this.fechar(true);
  }

  extenso(iso: string): string {
    const p = partesDaData(iso)!;
    const t = this.textos();
    const texto = t.dataPorExtenso(p.dia, p.mes, p.ano);
    return iso === this.hoje ? `${texto}, ${t.hoje}` : texto;
  }

  mudarMes(meses: number): void {
    this.focarDepois = false;
    this.foco.update((f) => somarMeses(f, meses));
  }

  escolherMes(evento: Event): void {
    const mes = Number((evento.target as HTMLSelectElement).value);
    this.focarDepois = false;
    this.foco.update((f) => mudarMesAno(f, partesDaData(f)!.ano, mes));
  }

  escolherAno(evento: Event): void {
    const ano = Math.floor(Number((evento.target as HTMLInputElement).value));
    if (!Number.isFinite(ano) || ano < 1 || ano > 9999) return;
    this.focarDepois = false;
    this.foco.update((f) => mudarMesAno(f, ano, partesDaData(f)!.mes));
  }

  teclarDia(evento: KeyboardEvent, dia: LkDiaDaGrade): void {
    const passos: Record<string, () => string> = {
      ArrowLeft: () => somarDias(dia.iso, -1),
      ArrowRight: () => somarDias(dia.iso, 1),
      ArrowUp: () => somarDias(dia.iso, -7),
      ArrowDown: () => somarDias(dia.iso, 7),
      Home: () => somarDias(dia.iso, -new Date(dia.iso + 'T00:00:00Z').getUTCDay()),
      End: () => somarDias(dia.iso, 6 - new Date(dia.iso + 'T00:00:00Z').getUTCDay()),
      PageUp: () => somarMeses(dia.iso, evento.shiftKey ? -12 : -1),
      PageDown: () => somarMeses(dia.iso, evento.shiftKey ? 12 : 1)
    };
    const passo = passos[evento.key];
    if (!passo) return;
    evento.preventDefault();
    this.focarDepois = true;
    this.foco.set(passo());
  }

  teclarPainel(evento: KeyboardEvent): void {
    if (evento.key !== 'Escape') return;
    evento.preventDefault();
    evento.stopPropagation();
    this.fechar(true);
  }

  cliqueFora(evento: Event): void {
    if (this.aberta() && !evento.composedPath().includes(this.elemento.nativeElement)) this.fechar();
  }

  saiuDoComponente(evento: FocusEvent): void {
    const destino = evento.relatedTarget as Node | null;
    if (destino && this.elemento.nativeElement.contains(destino)) return;
    if (this.aberta() && destino) this.fechar();
    else if (!this.aberta()) this.tocar();
  }
}
