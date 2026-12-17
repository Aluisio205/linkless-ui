import { booleanAttribute, ChangeDetectionStrategy, Component, computed, contentChildren, effect, input, model, output } from '@angular/core';
import { LkBotao } from '@linkless/ui/botao';
import { injetarTextos } from '@linkless/ui/core';
import { LkPasso, LkPassos } from '@linkless/ui/passos';
import { LkAssistentePasso } from './assistente-passo.component';

/**
 * Assistente (DSGOV: Wizard): fluxo em etapas com Voltar, Avançar e Concluir.
 * `vertical`: os passos ficam numa coluna à esquerda (DSGOV: wizard vertical; em tela estreita volta para cima).
 * `<lk-assistente (concluir)="salvar()"><lk-assistente-passo rotulo="Dados">...</lk-assistente-passo>...</lk-assistente>`
 */
@Component({
  selector: 'lk-assistente',
  imports: [LkPassos, LkBotao],
  templateUrl: './assistente.component.html',
  styleUrl: './assistente.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.vertical]': 'vertical()' }
})
export class LkAssistente {
  readonly atual = model(0);
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly textoConcluir = input<string | null>(null);
  readonly concluindo = input(false, { transform: booleanAttribute });
  readonly concluir = output<void>();
  readonly cancelar = output<void>();
  readonly etapas = contentChildren(LkAssistentePasso);
  protected readonly textos = injetarTextos();
  protected readonly passos = computed<LkPasso[]>(() => this.etapas().map((e) => ({ rotulo: e.rotulo(), descricao: e.descricao() })));
  protected readonly ultimo = computed(() => this.atual() >= this.etapas().length - 1);
  protected readonly podeAvancar = computed(() => this.etapas()[this.atual()]?.valido() ?? false);

  constructor() {
    effect(() => {
      const atual = this.atual();
      this.etapas().forEach((e, i) => e.ativo.set(i === atual));
    });
  }

  voltar(): void {
    if (this.atual() > 0) this.atual.set(this.atual() - 1);
    else this.cancelar.emit();
  }

  avancar(): void {
    if (!this.podeAvancar()) return;
    if (this.ultimo()) this.concluir.emit();
    else this.atual.set(this.atual() + 1);
  }
}
