import { booleanAttribute, ChangeDetectionStrategy, Component, input, model, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { injetarTextos } from '@linkless/ui/core';
import { LkSobreposicao } from '@linkless/ui/sobreposicao';

export interface LkMenuItem {
  rotulo: string;
  rota?: string;
  href?: string;
  /** Contador ou rótulo curto à direita (ex.: 3). */
  selo?: string | number;
  filhos?: LkMenuItem[];
  /** Título da seção: aparece acima do primeiro item de cada grupo (DSGOV: menu com grupos). */
  grupo?: string;
  /** Só marca como atual na rota exata (ex.: o "Início" em `/`, que senão ficaria marcado em todas as páginas). */
  exato?: boolean;
  /** Ícone à esquerda: o `d` de um `<path>` 24×24 com traço. */
  icone?: string;
}

/**
 * Menu (DSGOV: Menu): gaveta lateral com os itens (até dois níveis), por cima da tela e com a sobreposição.
 * `[(aberto)]` abre e fecha; Esc e clique fora fecham. `fixo` deixa sempre aberto ao lado do conteúdo em telas largas
 * (a partir de 992 px). Com um cabeçalho fixo em cima, `--lk-menu-topo` (altura dele) faz o menu fixo começar abaixo;
 * `--lk-menu-largura` muda a largura.
 */
@Component({
  selector: 'lk-menu',
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive, LkSobreposicao],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.aberto]': 'aberto()', '[class.fixo]': 'fixo()', '[class.sem-titulo]': '!titulo()', '(document:keydown.escape)': 'fechar()' }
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

  /** Mostra o título do grupo quando o item abre uma seção nova. */
  novoGrupo(i: number): string | null {
    const lista = this.itens();
    const g = lista[i]?.grupo;
    return g && (i === 0 || lista[i - 1].grupo !== g) ? g : null;
  }

  navegou(): void {
    if (!this.fixo()) this.fechar();
  }
}
