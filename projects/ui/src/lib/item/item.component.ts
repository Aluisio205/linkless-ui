import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Item (DSGOV: Item): linha com mídia à esquerda (`lkItemInicio`, ex.: avatar ou ícone), título, descrição
 * e ações à direita (`lkItemFim`). `clicavel` para itens que levam a outro lugar.
 */
@Component({
  selector: 'lk-item',
  templateUrl: './item.component.html',
  styleUrl: './item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'listitem', '[class.clicavel]': 'clicavel()', '[class.selecionado]': 'selecionado()', '[class.desabilitado]': 'desabilitado()', '[class.compacto]': 'compacto()' }
})
export class LkItem {
  readonly titulo = input('');
  readonly descricao = input('');
  readonly clicavel = input(false, { transform: booleanAttribute });
  readonly selecionado = input(false, { transform: booleanAttribute });
  readonly desabilitado = input(false, { transform: booleanAttribute });
  readonly compacto = input(false, { transform: booleanAttribute });
}
