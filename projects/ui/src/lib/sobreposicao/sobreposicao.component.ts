import { booleanAttribute, ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/**
 * Sobreposição (DSGOV: Scrim): escurece o fundo atrás de menus e diálogos. `ativa` mostra; clique fora emite `fechar`.
 * Com `local`, cobre só o elemento pai (que precisa de position: relative) em vez da tela toda.
 */
@Component({
  selector: 'lk-sobreposicao',
  templateUrl: './sobreposicao.component.html',
  styleUrl: './sobreposicao.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.ativa]': 'ativa()', '[class.local]': 'local()', '[class.desfoque]': 'desfoque()', '(click)': 'clicar($event)' }
})
export class LkSobreposicao {
  readonly ativa = input(false, { transform: booleanAttribute });
  readonly local = input(false, { transform: booleanAttribute });
  readonly desfoque = input(false, { transform: booleanAttribute });
  readonly fechar = output<void>();

  clicar(evento: MouseEvent): void {
    if (evento.target === evento.currentTarget) this.fechar.emit();
  }
}
