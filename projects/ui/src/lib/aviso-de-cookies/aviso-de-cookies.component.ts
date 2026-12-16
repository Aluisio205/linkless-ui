import { booleanAttribute, ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { LkBotao } from '../botao/botao.component';
import { injetarTextos } from '../core/textos';

/**
 * Aviso de cookies (DSGOV: Cookiebar): barra fixa embaixo com o texto e os botões. Guardar a escolha é da aplicação
 * (eventos `aceitar` e `recusar`); `[(visivel)]` esconde a barra depois da escolha.
 */
@Component({
  selector: 'lk-aviso-de-cookies',
  imports: [LkBotao],
  templateUrl: './aviso-de-cookies.component.html',
  styleUrl: './aviso-de-cookies.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'region', '[attr.aria-label]': 'titulo()', '[hidden]': '!visivel()' }
})
export class LkAvisoDeCookies {
  readonly visivel = model(true);
  readonly titulo = input('Cookies');
  readonly linkPolitica = input<string | null>(null);
  readonly textoLink = input('Política de privacidade');
  /** Sem o botão Recusar (só quando não há cookies opcionais). */
  readonly semRecusar = input(false, { transform: booleanAttribute });
  readonly aceitar = output<void>();
  readonly recusar = output<void>();
  protected readonly textos = injetarTextos();

  escolher(aceitou: boolean): void {
    if (aceitou) this.aceitar.emit();
    else this.recusar.emit();
    this.visivel.set(false);
  }
}
