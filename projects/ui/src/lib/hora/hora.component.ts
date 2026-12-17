import {
  afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, computed, effect, ElementRef, forwardRef, inject,
  input, numberAttribute, signal, untracked, viewChild
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import {
  LkControle, LkEstado, ajustarHora, horaAgora, injetarTextos, lerHora, lkId, mascararHora, mostrarPainel, partesDaHora
} from '@linkless/ui/core';
import { LkMensagem } from '@linkless/ui/mensagem';

type Parte = 'hora' | 'minuto';

/**
 * Hora (DSGOV: Datetimepicker, tipo hora). Campo com máscara hh:mm e um painel com hora e minutos que sobem
 * e descem pelas setas (ou ↑ ↓ no teclado). Valor "HH:mm" (vazio enquanto a hora digitada não estiver completa).
 * `passo` faz os minutos andarem de tanto em tanto (ex.: 5 ou 15).
 */
@Component({
  selector: 'lk-hora',
  imports: [LkMensagem],
  templateUrl: './hora.component.html',
  styleUrl: './hora.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LkHora), multi: true }],
  host: { '[class]': 'classes()', '(document:pointerdown)': 'cliqueFora($event)', '(focusout)': 'saiuDoComponente($event)' }
})
export class LkHora extends LkControle<string> {
  readonly rotulo = input('');
  readonly ajuda = input('');
  readonly placeholder = input<string | null>(null);
  readonly estado = input<LkEstado>('normal');
  readonly mensagem = input('');
  readonly obrigatorio = input(false, { transform: booleanAttribute });
  /** De quantos em quantos minutos as setas andam. */
  readonly passo = input(1, { transform: numberAttribute });
  readonly id = input(lkId('hora'));

  protected readonly textos = injetarTextos();
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly campo = viewChild.required<ElementRef<HTMLInputElement>>('campo');
  private readonly moldura = viewChild.required<ElementRef<HTMLElement>>('moldura');
  private readonly painel = viewChild<ElementRef<HTMLElement>>('painel');

  readonly aberta = signal(false);
  protected readonly texto = signal('');
  /** Hora mostrada no painel: a escolhida ou, sem ela, a de agora (só vira valor quando a pessoa mexe). */
  protected readonly proposta = signal('00:00');
  private focarDepois = false;

  protected readonly idPainel = computed(() => `${this.id()}-relogio`);
  protected readonly partes = computed(() => {
    const p = partesDaHora(this.proposta())!;
    return { hora: String(p.hora).padStart(2, '0'), minuto: String(p.minuto).padStart(2, '0') };
  });
  protected readonly mostraMensagem = computed(() => this.estado() !== 'normal' && !!this.mensagem());
  readonly classes = computed(() => [this.estado(), this.inativo() ? 'inativo' : '', this.aberta() ? 'aberta' : ''].join(' '));

  constructor() {
    super();
    effect(() => {
      const valor = this.value();
      untracked(() => {
        if ((lerHora(this.texto()) ?? '') !== valor) this.texto.set(lerHora(valor ?? '') ?? '');
      });
    });
    afterRenderEffect((aoLimpar) => {
      const painel = this.painel()?.nativeElement;
      if (!painel) return;
      aoLimpar(mostrarPainel(painel, this.moldura().nativeElement));
      if (this.focarDepois) painel.querySelector<HTMLInputElement>('.parte')?.focus();
      this.focarDepois = false;
    });
  }

  protected valorInicial(): string {
    return '';
  }

  digitar(evento: Event): void {
    const el = evento.target as HTMLInputElement;
    const texto = mascararHora(el.value);
    el.value = texto;
    this.texto.set(texto);
    const hora = lerHora(texto) ?? '';
    if (hora !== this.value()) this.alterar(hora);
    if (hora) this.proposta.set(hora);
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
    this.proposta.set(lerHora(this.value()) ?? horaAgora(this.passo()));
    this.focarDepois = focar;
    this.aberta.set(true);
  }

  fechar(devolverFoco = false): void {
    if (!this.aberta()) return;
    this.aberta.set(false);
    if (devolverFoco) this.campo().nativeElement.focus();
    else this.tocar();
  }

  ajustar(parte: Parte, sentido: 1 | -1): void {
    this.confirmar(ajustarHora(this.proposta(), parte, sentido, parte === 'minuto' ? this.passo() : 1));
  }

  digitarParte(parte: Parte, evento: Event): void {
    const el = evento.target as HTMLInputElement;
    const digitos = el.value.replace(/\D/g, '').slice(-2);
    el.value = digitos;
    if (digitos.length < 2) return;
    const n = Number(digitos);
    if (n > (parte === 'hora' ? 23 : 59)) return;
    const { hora, minuto } = this.partes();
    this.confirmar(parte === 'hora' ? `${digitos}:${minuto}` : `${hora}:${digitos}`);
  }

  teclarParte(parte: Parte, evento: KeyboardEvent): void {
    if (evento.key === 'ArrowUp' || evento.key === 'ArrowDown') {
      evento.preventDefault();
      this.ajustar(parte, evento.key === 'ArrowUp' ? 1 : -1);
    } else if (evento.key === 'Enter') {
      evento.preventDefault();
      this.confirmar(this.proposta());
      this.fechar(true);
    }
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

  private confirmar(hora: string): void {
    this.proposta.set(hora);
    this.texto.set(hora);
    if (hora !== this.value()) this.alterar(hora);
  }
}
