import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { injetarTextos } from '@linkless/ui/core';

export interface LkNotificacaoItem {
  id: string | number;
  titulo: string;
  texto?: string;
  /** Texto pronto da data ("há 5 min", "ontem"). */
  quando?: string;
  lida?: boolean;
}

/**
 * Notificação (DSGOV: Notification): painel com a lista de avisos, os não lidos em destaque e "marcar todas como lidas".
 * Costuma ficar num menu do cabeçalho. Eventos: `abrir` (clique num aviso) e `marcarLidas`.
 */
@Component({
  selector: 'lk-notificacao',
  templateUrl: './notificacao.component.html',
  styleUrl: './notificacao.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LkNotificacao {
  readonly itens = input<LkNotificacaoItem[]>([]);
  readonly titulo = input<string | null>(null);
  readonly abrir = output<LkNotificacaoItem>();
  readonly marcarLidas = output<void>();
  protected readonly textos = injetarTextos();
  protected readonly naoLidas = computed(() => this.itens().filter((i) => !i.lida).length);
}
