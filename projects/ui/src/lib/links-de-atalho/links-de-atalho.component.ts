import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { injetarTextos } from '@linkless/ui/core';

export interface LkAtalho {
  rotulo: string;
  /** Id do destino, sem o '#'. */
  alvo: string;
}

/**
 * Links de atalho (DSGOV: Skiplink): ficam escondidos e aparecem no primeiro Tab, para pular direto ao conteúdo.
 * Coloque logo no início da página. Sem `atalhos`, usa conteúdo (#conteudo), menu (#menu) e rodapé (#rodape).
 */
@Component({
  selector: 'lk-links-de-atalho',
  templateUrl: './links-de-atalho.component.html',
  styleUrl: './links-de-atalho.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LkLinksDeAtalho {
  readonly atalhos = input<LkAtalho[] | null>(null);
  protected readonly textos = injetarTextos();
  readonly lista = computed<LkAtalho[]>(
    () =>
      this.atalhos() ?? [
        { rotulo: this.textos().irParaConteudo, alvo: 'conteudo' },
        { rotulo: this.textos().irParaMenu, alvo: 'menu' },
        { rotulo: this.textos().irParaRodape, alvo: 'rodape' }
      ]
  );

  ir(evento: Event, alvo: string): void {
    const destino = document.getElementById(alvo);
    if (!destino) return;
    evento.preventDefault();
    if (!destino.hasAttribute('tabindex')) destino.setAttribute('tabindex', '-1');
    destino.focus();
    destino.scrollIntoView?.();
  }
}
