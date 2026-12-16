import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Botão mágico (DSGOV: Magic button): a ação principal da tela, redonda e com destaque (ex.: "Novo concurso").
 * Use um por tela. `flutuante` fixa no canto inferior direito. Com só ícone, dê um `aria-label`.
 */
@Component({
  selector: 'button[lkBotaoMagico], a[lkBotaoMagico]',
  templateUrl: './botao-magico.component.html',
  styleUrl: './botao-magico.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': "'lk-botao-magico ' + tamanho()", '[class.flutuante]': 'flutuante()' }
})
export class LkBotaoMagico {
  readonly tamanho = input<'pequeno' | 'medio' | 'grande'>('medio');
  readonly flutuante = input(false, { transform: booleanAttribute });
}
