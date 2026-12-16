import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { injetarTextos } from '@linkless/ui/core';

/** Um passo da trilha: com `rota` (routerLink) ou `href`; o último é a página atual. */
export interface LkTrilhaItem {
  rotulo: string;
  rota?: string | unknown[];
  href?: string;
}

/** Trilha de navegação (DSGOV: Breadcrumb). Em telas estreitas, mostra só o início e os dois últimos. */
@Component({
  selector: 'lk-trilha',
  imports: [RouterLink],
  templateUrl: './trilha.component.html',
  styleUrl: './trilha.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LkTrilha {
  readonly itens = input<LkTrilhaItem[]>([]);
  protected readonly textos = injetarTextos();
}
