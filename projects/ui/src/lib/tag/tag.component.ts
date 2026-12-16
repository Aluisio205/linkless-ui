import { booleanAttribute, ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { injetarTextos } from '@linkless/ui/core';

export type LkTagVariante = 'neutra' | 'primaria' | 'destaque' | 'sucesso' | 'aviso' | 'perigo' | 'info';

/** Tag (DSGOV: Tag): rótulo curto. `removivel` mostra o ✕ (evento `remover`). */
@Component({
  selector: 'lk-tag',
  templateUrl: './tag.component.html',
  styleUrl: './tag.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'variante()' }
})
export class LkTag {
  readonly variante = input<LkTagVariante>('neutra');
  readonly removivel = input(false, { transform: booleanAttribute });
  readonly remover = output<void>();
  protected readonly textos = injetarTextos();
}
