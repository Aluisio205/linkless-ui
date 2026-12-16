import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface LkRodapeLink {
  rotulo: string;
  rota?: string;
  href?: string;
}
export interface LkRodapeColuna {
  titulo: string;
  links: LkRodapeLink[];
}

/**
 * Rodapé (DSGOV: Footer): marca (`lkRodapeMarca`), colunas de links, redes sociais (`lkRodapeRedes`)
 * e a linha final (conteúdo do componente: direitos, licença).
 */
@Component({
  selector: 'lk-rodape',
  imports: [RouterLink],
  templateUrl: './rodape.component.html',
  styleUrl: './rodape.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'contentinfo', id: 'rodape' }
})
export class LkRodape {
  readonly colunas = input<LkRodapeColuna[]>([]);
}
