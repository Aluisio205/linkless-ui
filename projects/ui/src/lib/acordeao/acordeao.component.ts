import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Acordeão (DSGOV: Accordion): grupo de `lk-acordeao-item`. Com `unico`, abrir um fecha os outros. */
@Component({
  selector: 'lk-acordeao',
  templateUrl: './acordeao.component.html',
  styleUrl: './acordeao.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LkAcordeao {
  readonly unico = input(false, { transform: booleanAttribute });
  private readonly itens = new Set<{ fecharSeOutro(outro: unknown): void }>();

  registrar(item: { fecharSeOutro(outro: unknown): void }): () => void {
    this.itens.add(item);
    return () => this.itens.delete(item);
  }

  abriu(item: unknown): void {
    if (this.unico()) this.itens.forEach((i) => i.fecharSeOutro(item));
  }
}
