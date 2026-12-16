import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Cartão (DSGOV: Card). Partes opcionais: `lkCartaoCapa` (imagem), `lkCartaoCabecalho`, o conteúdo e `lkCartaoRodape`.
 * `interativo` dá o efeito de passar o mouse (use quando o cartão inteiro é um link).
 */
@Component({
  selector: 'lk-cartao',
  templateUrl: './cartao.component.html',
  styleUrl: './cartao.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.interativo]': 'interativo()', '[class.plano]': 'plano()', '[class.desabilitado]': 'desabilitado()' }
})
export class LkCartao {
  readonly interativo = input(false, { transform: booleanAttribute });
  /** Sem sombra, só a borda. */
  readonly plano = input(false, { transform: booleanAttribute });
  readonly desabilitado = input(false, { transform: booleanAttribute });
}
