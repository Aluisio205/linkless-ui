import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Lista (DSGOV: List): agrupa `lk-item`, com título opcional e divisórias entre os itens. */
@Component({
  selector: 'lk-lista',
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.dividida]': 'dividida()', '[class.horizontal]': 'horizontal()' }
})
export class LkLista {
  readonly titulo = input('');
  readonly dividida = input(true, { transform: booleanAttribute });
  readonly horizontal = input(false, { transform: booleanAttribute });
}
