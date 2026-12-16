import { booleanAttribute, ChangeDetectionStrategy, Component, DestroyRef, inject, input, model } from '@angular/core';
import { lkId } from '@linkless/ui/core';
import { LkAcordeao } from './acordeao.component';

/** Um painel do `lk-acordeao`: título clicável e conteúdo que abre e fecha (`[(aberto)]`). */
@Component({
  selector: 'lk-acordeao-item',
  templateUrl: './acordeao-item.component.html',
  styleUrl: './acordeao-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.aberto]': 'aberto()' }
})
export class LkAcordeaoItem {
  readonly titulo = input('');
  readonly descricao = input('');
  readonly aberto = model(false);
  readonly desabilitado = input(false, { transform: booleanAttribute });
  private readonly grupo = inject(LkAcordeao, { optional: true });
  protected readonly id = lkId('acordeao');

  constructor() {
    const sair = this.grupo?.registrar(this);
    if (sair) inject(DestroyRef).onDestroy(sair);
  }

  alternar(): void {
    this.aberto.set(!this.aberto());
    if (this.aberto()) this.grupo?.abriu(this);
  }

  fecharSeOutro(outro: unknown): void {
    if (outro !== this) this.aberto.set(false);
  }
}
