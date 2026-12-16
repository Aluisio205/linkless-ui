import { booleanAttribute, ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

/** Uma etapa do `lk-assistente`. `valido` (padrão: sim) libera o "Avançar". */
@Component({
  selector: 'lk-assistente-passo',
  templateUrl: './assistente-passo.component.html',
  styleUrl: './assistente-passo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[hidden]': '!ativo()', role: 'group', '[attr.aria-label]': 'rotulo()' }
})
export class LkAssistentePasso {
  readonly rotulo = input.required<string>();
  readonly descricao = input('');
  readonly valido = input(true, { transform: booleanAttribute });
  /** Controlado pelo `lk-assistente`. */
  readonly ativo = signal(false);
}
