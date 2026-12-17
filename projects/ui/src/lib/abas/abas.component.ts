import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, contentChildren, effect, input, model } from '@angular/core';
import { lkId } from '@linkless/ui/core';
import { LkAba } from './aba.component';

/**
 * Abas (DSGOV: Tab). `<lk-abas [(ativa)]="aba"><lk-aba rotulo="Estudos" valor="estudos">...</lk-aba></lk-abas>`.
 * Teclado: setas, Home e End (padrão de abas do WAI-ARIA). Rola na horizontal quando não cabe.
 * Ícone na aba com `<ng-template lkAbaIcone>` (com `iconesEmCima`, o ícone fica sobre o texto).
 * `densidade`: alta (40 px), normal (56 px) ou baixa (64 px).
 */
@Component({
  selector: 'lk-abas',
  templateUrl: './abas.component.html',
  styleUrl: './abas.component.scss',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'densidade()' }
})
export class LkAbas {
  /** Valor (ou posição) da aba ativa. */
  readonly ativa = model<string | number>(0);
  readonly rotulo = input('');
  readonly densidade = input<'alta' | 'normal' | 'baixa'>('normal');
  readonly iconesEmCima = input(false, { transform: booleanAttribute });
  readonly abas = contentChildren(LkAba);
  private readonly id = lkId('abas');
  protected readonly indiceAtivo = computed(() => {
    const i = this.abas().findIndex((a, n) => this.chave(a, n) === this.ativa());
    return i >= 0 ? i : 0;
  });

  constructor() {
    effect(() => {
      const ativa = this.indiceAtivo();
      this.abas().forEach((aba, i) => {
        aba.ativa.set(i === ativa);
        aba.idAba.set(`${this.id}-aba-${i}`);
        aba.idPainel.set(`${this.id}-painel-${i}`);
      });
    });
  }

  chave(aba: LkAba, i: number): string | number {
    return aba.valor() ?? i;
  }

  escolher(i: number): void {
    const aba = this.abas()[i];
    if (aba && !aba.desabilitada()) this.ativa.set(this.chave(aba, i));
  }

  teclar(evento: KeyboardEvent, i: number): void {
    const abas = this.abas();
    const habilitadas = abas.map((_, n) => n).filter((n) => !abas[n].desabilitada());
    const pos = habilitadas.indexOf(i);
    const n = habilitadas.length;
    const alvo = { ArrowRight: habilitadas[(pos + 1) % n], ArrowLeft: habilitadas[(pos - 1 + n) % n], Home: habilitadas[0], End: habilitadas[n - 1] }[evento.key];
    if (alvo === undefined) return;
    evento.preventDefault();
    this.escolher(alvo);
    queueMicrotask(() => document.getElementById(`${this.id}-aba-${alvo}`)?.focus());
  }
}
