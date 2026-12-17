import {
  afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, computed, effect, ElementRef, forwardRef, inject,
  input, signal, untracked, viewChild
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LkCalendario } from '@linkless/ui/calendario';
import {
  LkControle, LkEstado, formatarData, hojeIso, injetarTextos, lerData, lkId, mascararData, mostrarPainel, partesDaData, prenderNoLimite
} from '@linkless/ui/core';
import { LkMensagem } from '@linkless/ui/mensagem';

/** Intervalo de datas em ISO ("2026-12-01"); cada ponta fica vazia enquanto não estiver completa. */
export interface LkPeriodo {
  de: string;
  ate: string;
}

/**
 * Período (DSGOV: Datetimepicker, tipo intervalo). Dois campos com máscara (de e até) e um calendário em que
 * o primeiro clique marca o início e o segundo, o fim (na ordem que for: o menor vira o início).
 * Valor: `{ de, ate }` em ISO.
 */
@Component({
  selector: 'lk-periodo',
  imports: [LkCalendario, LkMensagem],
  templateUrl: './periodo.component.html',
  styleUrl: './periodo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LkPeriodoDeDatas), multi: true }],
  host: { '[class]': 'classes()', '(document:pointerdown)': 'cliqueFora($event)', '(focusout)': 'saiuDoComponente($event)' }
})
export class LkPeriodoDeDatas extends LkControle<LkPeriodo> {
  readonly rotulo = input('');
  readonly ajuda = input('');
  readonly estado = input<LkEstado>('normal');
  readonly mensagem = input('');
  readonly obrigatorio = input(false, { transform: booleanAttribute });
  readonly minimo = input<string | null>(null);
  readonly maximo = input<string | null>(null);
  readonly id = input(lkId('periodo'));

  protected readonly textos = injetarTextos();
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly campoDe = viewChild.required<ElementRef<HTMLInputElement>>('campoDe');
  private readonly moldura = viewChild.required<ElementRef<HTMLElement>>('moldura');
  private readonly painel = viewChild<ElementRef<HTMLElement>>('painel');

  readonly aberta = signal(false);
  protected readonly textoDe = signal('');
  protected readonly textoAte = signal('');
  protected readonly foco = signal(hojeIso());
  protected readonly focarAoAbrir = signal(false);
  /** No calendário, o próximo clique escolhe o fim (o início já foi escolhido). */
  protected readonly escolhendoFim = signal(false);
  protected readonly ordem = computed(() => this.textos().formatoData);
  protected readonly idPainel = computed(() => `${this.id()}-calendario`);
  protected readonly mostraMensagem = computed(() => this.estado() !== 'normal' && !!this.mensagem());
  readonly classes = computed(() => [this.estado(), this.inativo() ? 'inativo' : '', this.aberta() ? 'aberta' : ''].join(' '));

  constructor() {
    super();
    effect(() => {
      const { de, ate } = this.value();
      const ordem = this.ordem();
      untracked(() => {
        if ((lerData(this.textoDe(), ordem) ?? '') !== de) this.textoDe.set(de ? formatarData(de, ordem) : '');
        if ((lerData(this.textoAte(), ordem) ?? '') !== ate) this.textoAte.set(ate ? formatarData(ate, ordem) : '');
      });
    });
    afterRenderEffect((aoLimpar) => {
      const painel = this.painel()?.nativeElement;
      if (!painel) return;
      aoLimpar(mostrarPainel(painel, this.moldura().nativeElement));
    });
  }

  protected valorInicial(): LkPeriodo {
    return { de: '', ate: '' };
  }

  digitar(ponta: 'de' | 'ate', evento: Event): void {
    const el = evento.target as HTMLInputElement;
    const texto = mascararData(el.value);
    el.value = texto;
    (ponta === 'de' ? this.textoDe : this.textoAte).set(texto);
    const iso = lerData(texto, this.ordem()) ?? '';
    if (iso !== this.value()[ponta]) this.alterar({ ...this.value(), [ponta]: iso });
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
    const { de } = this.value();
    this.foco.set(partesDaData(de) ? de : prenderNoLimite(hojeIso(), this.minimo(), this.maximo()));
    this.escolhendoFim.set(false);
    this.focarAoAbrir.set(focar);
    this.aberta.set(true);
  }

  fechar(devolverFoco = false): void {
    if (!this.aberta()) return;
    this.aberta.set(false);
    if (devolverFoco) this.campoDe().nativeElement.focus();
    else this.tocar();
  }

  escolher(iso: string): void {
    if (!this.escolhendoFim()) {
      this.alterar({ de: iso, ate: '' });
      this.escolhendoFim.set(true);
      return;
    }
    const de = this.value().de;
    this.alterar(iso < de ? { de: iso, ate: de } : { de, ate: iso });
    this.escolhendoFim.set(false);
    this.fechar(true);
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
    // Foco que vai para dentro ou para um contêiner (a modal, ao clicar em algo sem foco) não fecha o painel.
    if (destino && (this.elemento.nativeElement.contains(destino) || destino.contains(this.elemento.nativeElement))) return;
    if (this.aberta() && destino) this.fechar();
    else if (!this.aberta()) this.tocar();
  }
}
