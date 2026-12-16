import { booleanAttribute, ChangeDetectionStrategy, Component, input, model, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { injetarTextos } from '../core/textos';
import { LkSobreposicao } from '../sobreposicao/sobreposicao.component';

export interface LkMenuItem {
  rotulo: string;
  rota?: string;
  href?: string;
  /** Contador ou rótulo curto à direita (ex.: 3). */
  selo?: string | number;
  filhos?: LkMenuItem[];
}

/**
 * Menu (DSGOV: Menu): gaveta lateral com os itens (até dois níveis), por cima da tela e com a sobreposição.
 * `[(aberto)]` abre e fecha; Esc e clique fora fecham. `fixo` deixa sempre aberto ao lado do conteúdo em telas largas.
 */
@Component({
  selector: 'lk-menu',
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive, LkSobreposicao],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.aberto]': 'aberto()', '[class.fixo]': 'fixo()', '(document:keydown.escape)': 'fechar()' }
})
export class LkMenu {
  readonly itens = input<LkMenuItem[]>([]);
  readonly titulo = input('');
  readonly aberto = model(false);
  readonly fixo = input(false, { transform: booleanAttribute });
  protected readonly textos = injetarTextos();
  protected readonly expandidos = signal<Set<string>>(new Set());

  fechar(): void {
    if (this.aberto()) this.aberto.set(false);
  }

  expandido(item: LkMenuItem): boolean {
    return this.expandidos().has(item.rotulo);
  }

  alternar(item: LkMenuItem): void {
    const s = new Set(this.expandidos());
    if (s.has(item.rotulo)) s.delete(item.rotulo);
    else s.add(item.rotulo);
    this.expandidos.set(s);
  }

  navegou(): void {
    if (!this.fixo()) this.fechar();
  }
}
