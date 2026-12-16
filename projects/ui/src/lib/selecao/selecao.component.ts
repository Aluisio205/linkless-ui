import { afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, computed, effect, ElementRef, forwardRef, inject, input, signal, viewChild } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LkControle, LkEstado, mostrarPainel } from '@linkless/ui/core';
import { lkId } from '@linkless/ui/core';
import { injetarTextos } from '@linkless/ui/core';
import { LkMensagem } from '@linkless/ui/mensagem';
import { LkOpcao, filtrarOpcoes, proximoHabilitado } from './opcoes';

/**
 * Seleção (DSGOV: Select): lista de opções com busca opcional e seleção múltipla.
 * Valor: o `valor` da opção (ou a lista deles, com `multiplo`). Teclado: setas, Home/End, Enter, Esc.
 */
@Component({
  selector: 'lk-selecao',
  imports: [LkMensagem],
  templateUrl: './selecao.component.html',
  styleUrl: './selecao.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LkSelecao), multi: true }],
  host: { '[class]': 'classes()', '(document:click)': 'cliqueFora($event)' }
})
export class LkSelecao extends LkControle<unknown> {
  readonly opcoes = input<LkOpcao[]>([]);
  readonly multiplo = input(false, { transform: booleanAttribute });
  readonly busca = input(false, { transform: booleanAttribute });
  readonly tamanho = input<'pequeno' | 'medio' | 'grande'>('medio');
  readonly rotulo = input('');
  /** Nome lido pelo leitor de tela quando não há rótulo visível. */
  readonly rotuloAcessivel = input('');
  readonly ajuda = input('');
  readonly placeholder = input<string | null>(null);
  readonly estado = input<LkEstado>('normal');
  readonly mensagem = input('');
  readonly obrigatorio = input(false, { transform: booleanAttribute });
  readonly id = input(lkId('selecao'));

  protected readonly textos = injetarTextos();
  private readonly elemento = inject(ElementRef<HTMLElement>);
  private readonly campoBusca = viewChild<ElementRef<HTMLInputElement>>('campoBusca');
  private readonly gatilho = viewChild.required<ElementRef<HTMLButtonElement>>('gatilho');
  private readonly painel = viewChild<ElementRef<HTMLElement>>('painel');

  readonly aberta = signal(false);
  readonly termo = signal('');
  readonly ativo = signal(-1);

  protected readonly idLista = computed(() => `${this.id()}-lista`);
  protected readonly visiveis = computed(() => filtrarOpcoes(this.opcoes(), this.termo()));
  protected readonly selecionados = computed<unknown[]>(() => {
    const v = this.value();
    return this.multiplo() ? (Array.isArray(v) ? v : []) : v === null || v === undefined ? [] : [v];
  });
  protected readonly resumo = computed(() => {
    const sel = this.opcoes().filter((o) => this.selecionados().includes(o.valor));
    if (!sel.length) return '';
    if (!this.multiplo() || sel.length === 1) return sel[0].rotulo;
    return sel.length <= 2 ? sel.map((o) => o.rotulo).join(', ') : this.textos().selecionados(sel.length);
  });
  protected readonly todosMarcados = computed(() => {
    const habilitadas = this.visiveis().filter((o) => !o.desabilitada);
    return habilitadas.length > 0 && habilitadas.every((o) => this.selecionados().includes(o.valor));
  });
  protected readonly mostraMensagem = computed(() => this.estado() !== 'normal' && !!this.mensagem());
  readonly classes = computed(() => [this.estado(), this.tamanho(), this.inativo() ? 'inativo' : '', this.aberta() ? 'aberta' : ''].join(' '));

  constructor() {
    super();
    effect(() => {
      if (this.aberta() && this.busca()) queueMicrotask(() => this.campoBusca()?.nativeElement.focus());
    });
    // A lista vai para a camada de cima (popover), com a largura do campo: não é cortada por modal, cartão ou rolagem.
    afterRenderEffect((aoLimpar) => {
      const painel = this.painel()?.nativeElement;
      if (!painel) return;
      const gatilho = this.gatilho().nativeElement;
      painel.style.width = `${gatilho.offsetWidth}px`;
      aoLimpar(mostrarPainel(painel, gatilho));
    });
  }

  protected valorInicial(): unknown {
    return null;
  }

  idOpcao(i: number): string {
    return `${this.id()}-opcao-${i}`;
  }

  marcada(o: LkOpcao): boolean {
    return this.selecionados().includes(o.valor);
  }

  alternar(): void {
    if (this.aberta()) this.fechar();
    else this.abrir();
  }

  abrir(): void {
    if (this.inativo()) return;
    this.aberta.set(true);
    const i = this.visiveis().findIndex((o) => this.marcada(o));
    this.ativo.set(i >= 0 ? i : proximoHabilitado(this.visiveis(), -1, 1));
  }

  fechar(devolverFoco = false): void {
    if (!this.aberta()) return;
    this.aberta.set(false);
    this.termo.set('');
    this.tocar();
    if (devolverFoco) this.gatilho().nativeElement.focus();
  }

  escolher(o: LkOpcao): void {
    if (o.desabilitada) return;
    if (this.multiplo()) {
      const atual = this.selecionados();
      this.alterar(atual.includes(o.valor) ? atual.filter((v) => v !== o.valor) : [...atual, o.valor]);
    } else {
      this.alterar(o.valor);
      this.fechar(true);
    }
  }

  marcarTodos(): void {
    const habilitadas = this.visiveis().filter((o) => !o.desabilitada).map((o) => o.valor);
    const atual = this.selecionados();
    this.alterar(this.todosMarcados() ? atual.filter((v) => !habilitadas.includes(v)) : [...new Set([...atual, ...habilitadas])]);
  }

  teclar(evento: KeyboardEvent): void {
    const lista = this.visiveis();
    switch (evento.key) {
      case 'ArrowDown':
        evento.preventDefault();
        if (!this.aberta()) this.abrir();
        else this.ativo.set(proximoHabilitado(lista, this.ativo(), 1));
        break;
      case 'ArrowUp':
        evento.preventDefault();
        if (!this.aberta()) this.abrir();
        else this.ativo.set(proximoHabilitado(lista, this.ativo(), -1));
        break;
      case 'Home':
        if (this.aberta()) { evento.preventDefault(); this.ativo.set(proximoHabilitado(lista, -1, 1)); }
        break;
      case 'End':
        if (this.aberta()) { evento.preventDefault(); this.ativo.set(proximoHabilitado(lista, lista.length, -1)); }
        break;
      case 'Enter':
      case ' ':
        if (evento.key === ' ' && evento.target instanceof HTMLInputElement) return;
        evento.preventDefault();
        if (!this.aberta()) this.abrir();
        else if (lista[this.ativo()]) this.escolher(lista[this.ativo()]);
        break;
      case 'Escape':
        if (this.aberta()) { evento.preventDefault(); this.fechar(true); }
        break;
      case 'Tab':
        this.fechar();
        break;
    }
    if (this.aberta()) queueMicrotask(() => document.getElementById(this.idOpcao(this.ativo()))?.scrollIntoView?.({ block: 'nearest' }));
  }

  buscar(evento: Event): void {
    this.termo.set((evento.target as HTMLInputElement).value);
    this.ativo.set(proximoHabilitado(this.visiveis(), -1, 1));
  }

  cliqueFora(evento: MouseEvent): void {
    if (this.aberta() && !this.elemento.nativeElement.contains(evento.target as Node)) this.fechar();
  }
}
