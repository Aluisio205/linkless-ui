import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { injetarTextos } from '@linkless/ui/core';

export type LkMensagemTipo = 'info' | 'sucesso' | 'aviso' | 'perigo';

/**
 * Mensagem (DSGOV: Message): aviso na página. `fechavel` mostra o ✕ e esconde (`[(visivel)]`).
 * `feedback` é a versão compacta, embaixo de um campo.
 */
@Component({
  selector: 'lk-mensagem',
  templateUrl: './mensagem.component.html',
  styleUrl: './mensagem.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classes()', '[attr.role]': 'papel()', '[hidden]': '!visivel()' }
})
export class LkMensagem {
  readonly tipo = input<LkMensagemTipo>('info');
  readonly titulo = input('');
  readonly fechavel = input(false, { transform: booleanAttribute });
  readonly feedback = input(false, { transform: booleanAttribute });
  readonly visivel = model(true);
  protected readonly textos = injetarTextos();

  readonly classes = computed(() => `${this.tipo()}${this.feedback() ? ' feedback' : ''}`);
  readonly papel = computed(() => (this.tipo() === 'perigo' || this.tipo() === 'aviso' ? 'alert' : 'status'));
}
