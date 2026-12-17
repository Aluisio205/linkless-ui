import { booleanAttribute, ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { lkId } from '@linkless/ui/core';

/**
 * Grupo dentro do `lk-lista` (DSGOV: List, grupos por rótulo e por expansão). O `titulo` fica em cima dos itens;
 * com `expansivel`, ele vira botão que mostra e esconde os itens (`[(aberto)]`).
 */
@Component({
  selector: 'lk-grupo-da-lista',
  templateUrl: './grupo-da-lista.component.html',
  styleUrl: './grupo-da-lista.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'listitem' }
})
export class LkGrupoDaLista {
  readonly titulo = input.required<string>();
  readonly expansivel = input(false, { transform: booleanAttribute });
  readonly aberto = model(true);
  protected readonly id = lkId('grupo');
}
