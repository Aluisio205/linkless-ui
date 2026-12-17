import { afterRenderEffect, ChangeDetectionStrategy, Component, computed, ElementRef, inject, input, model, output, signal } from '@angular/core';
import {
  LkDiaDaGrade, dentroDoLimite, gradeDoMes, hojeIso, injetarTextos, mudarMesAno, partesDaData, somarDias, somarMeses
} from '@linkless/ui/core';
import { LkSelecao } from '@linkless/ui/selecao';

/**
 * Calendário de um mês (DSGOV: Datetimepicker). Usado pelo `lk-data` e pelo `lk-periodo`, e também sozinho.
 * Marca um dia (`escolhido`) ou um intervalo (`inicio` e `fim`); avisa o dia clicado em `(dia)`.
 * Teclado: setas, Home/End, PageUp/PageDown (com Shift, um ano) e Enter.
 */
@Component({
  selector: 'lk-calendario',
  templateUrl: './calendario.component.html',
  imports: [LkSelecao],
  styleUrl: './calendario.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LkCalendario {
  /** Dia com o foco; o mês mostrado é o dele. */
  readonly foco = model(hojeIso());
  readonly escolhido = input<string | null>(null);
  /** Intervalo marcado (com `inicio` e sem `fim`, a passagem do mouse mostra a prévia). */
  readonly inicio = input<string | null>(null);
  readonly fim = input<string | null>(null);
  readonly minimo = input<string | null>(null);
  readonly maximo = input<string | null>(null);
  /** Põe o foco no dia ao abrir. */
  readonly focar = input(false);
  readonly dia = output<string>();

  protected readonly textos = injetarTextos();
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly hoje = hojeIso();
  protected readonly previa = signal<string | null>(null);
  private focarDepois = false;

  protected readonly opcoesMeses = computed(() => this.textos().meses.map((rotulo, i) => ({ valor: i + 1, rotulo })));
  protected readonly visivel = computed(() => partesDaData(this.foco()) ?? partesDaData(this.hoje)!);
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
  /** Ponta final do intervalo mostrado (o fim, ou a prévia sob o mouse). */
  private readonly ponta = computed(() => this.fim() || (this.inicio() ? this.previa() : null));
  private readonly limites = computed(() => {
    const a = this.inicio();
    const b = this.ponta();
    if (!a || !b) return null;
    return a <= b ? [a, b] : [b, a];
  });

  private jaFocou = false;

  constructor() {
    afterRenderEffect(() => {
      this.foco();
      const abrindo = this.focar() && !this.jaFocou;
      this.jaFocou = true;
      if (!this.focarDepois && !abrindo) return;
      this.elemento.nativeElement.querySelector<HTMLElement>('.dia[tabindex="0"]')?.focus();
      this.focarDepois = false;
    });
  }

  permitido(iso: string): boolean {
    return dentroDoLimite(iso, this.minimo(), this.maximo());
  }

  marcado(iso: string): boolean {
    const l = this.limites();
    return iso === this.escolhido() || (!!l && (iso === l[0] || iso === l[1])) || (!l && iso === this.inicio());
  }

  noMeio(iso: string): boolean {
    const l = this.limites();
    return !!l && iso > l[0] && iso < l[1];
  }

  pontaDoIntervalo(iso: string): 'inicio' | 'fim' | null {
    const l = this.limites();
    if (!l || l[0] === l[1]) return null;
    return iso === l[0] ? 'inicio' : iso === l[1] ? 'fim' : null;
  }

  extenso(iso: string): string {
    const p = partesDaData(iso)!;
    const t = this.textos();
    const texto = t.dataPorExtenso(p.dia, p.mes, p.ano);
    return iso === this.hoje ? `${texto}, ${t.hoje}` : texto;
  }

  escolher(d: LkDiaDaGrade): void {
    if (this.permitido(d.iso)) this.dia.emit(d.iso);
  }

  mudarMes(meses: number): void {
    this.foco.update((f) => somarMeses(f, meses));
  }

  escolherMes(mes: number): void {
    if (!mes) return;
    this.foco.update((f) => mudarMesAno(f, partesDaData(f)!.ano, mes));
  }

  escolherAno(evento: Event): void {
    const ano = Math.floor(Number((evento.target as HTMLInputElement).value));
    if (!Number.isFinite(ano) || ano < 1 || ano > 9999) return;
    this.foco.update((f) => mudarMesAno(f, ano, partesDaData(f)!.mes));
  }

  teclarDia(evento: KeyboardEvent, d: LkDiaDaGrade): void {
    const semana = new Date(d.iso + 'T00:00:00Z').getUTCDay();
    const passos: Record<string, () => string> = {
      ArrowLeft: () => somarDias(d.iso, -1),
      ArrowRight: () => somarDias(d.iso, 1),
      ArrowUp: () => somarDias(d.iso, -7),
      ArrowDown: () => somarDias(d.iso, 7),
      Home: () => somarDias(d.iso, -semana),
      End: () => somarDias(d.iso, 6 - semana),
      PageUp: () => somarMeses(d.iso, evento.shiftKey ? -12 : -1),
      PageDown: () => somarMeses(d.iso, evento.shiftKey ? 12 : 1)
    };
    const passo = passos[evento.key];
    if (!passo) return;
    evento.preventDefault();
    this.focarDepois = true;
    const novo = passo();
    this.foco.set(novo);
    if (this.inicio() && !this.fim()) this.previa.set(novo);
  }
}
