import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Lista (DSGOV: List): agrupa `lk-item`, com título opcional e divisórias entre os itens.
 * `densidade`: alta (40 px), média (48 px) ou baixa (64 px) por item. Grupos com `lk-grupo-da-lista`
 * (por rótulo, ou `expansivel` para abrir e fechar).
 */
@Component({
  selector: 'lk-lista',
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'densidade() ?? ""', '[class.dividida]': 'dividida()', '[class.horizontal]': 'horizontal()' }
})
export class LkLista {
  readonly titulo = input('');
  readonly dividida = input(true, { transform: booleanAttribute });
  readonly horizontal = input(false, { transform: booleanAttribute });
  readonly densidade = input<'alta' | 'media' | 'baixa' | null>(null);
}
