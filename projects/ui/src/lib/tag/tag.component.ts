import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, numberAttribute, output } from '@angular/core';
import { injetarTextos } from '@linkless/ui/core';

export type LkTagVariante = 'neutra' | 'primaria' | 'destaque' | 'sucesso' | 'aviso' | 'perigo' | 'info';

/**
 * Tag (DSGOV: Tag): rótulo curto. `removivel` mostra o ✕ (evento `remover`). Ícone: ponha um `<svg>` no conteúdo.
 * Modelos: texto (padrão); `[contador]="n"` (número em pílula, "99+" acima de `maximo`); `status` (bolinha colorida,
 * com ou sem texto ao lado; sem texto, dê o `rotulo` para o leitor de tela). `tamanho`: pequeno, médio ou grande.
 */
@Component({
  selector: 'lk-tag',
  templateUrl: './tag.component.html',
  styleUrl: './tag.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'classes()',
    '[attr.role]': "status() && rotulo() ? 'img' : null",
    '[attr.aria-label]': 'rotulo() || null'
  }
})
export class LkTag {
  readonly variante = input<LkTagVariante>('neutra');
  readonly tamanho = input<'pequeno' | 'medio' | 'grande'>('medio');
  readonly removivel = input(false, { transform: booleanAttribute });
  readonly contador = input<number | null>(null);
  readonly maximo = input(99, { transform: numberAttribute });
  readonly status = input(false, { transform: booleanAttribute });
  readonly rotulo = input('');
  readonly remover = output<void>();
  protected readonly textos = injetarTextos();
  protected readonly numero = computed(() => {
    const n = this.contador();
    return n === null ? '' : n > this.maximo() ? `${this.maximo()}+` : String(n);
  });
  readonly classes = computed(() =>
    [this.variante(), this.tamanho(), this.contador() !== null ? 'contador' : '', this.status() ? 'status' : ''].join(' ')
  );
}
