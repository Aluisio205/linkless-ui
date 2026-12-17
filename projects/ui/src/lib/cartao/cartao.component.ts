import { booleanAttribute, ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { injetarTextos, lkId } from '@linkless/ui/core';

/**
 * Cartão (DSGOV: Card). Partes opcionais: `lkCartaoCapa` (imagem), `lkCartaoCabecalho`, o conteúdo e `lkCartaoRodape`.
 * `interativo` dá o efeito de passar o mouse (use quando o cartão inteiro é um link).
 * `expansivel`: o que estiver em `lkCartaoMais` só aparece ao clicar em "Mostrar mais" (`[(aberto)]`).
 * `alturaMaxima` (ex.: "240px"): o conteúdo rola dentro do cartão.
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
  readonly expansivel = input(false, { transform: booleanAttribute });
  readonly aberto = model(false);
  readonly alturaMaxima = input<string | null>(null);
  protected readonly textos = injetarTextos();
  protected readonly idMais = lkId('cartao-mais');
}
