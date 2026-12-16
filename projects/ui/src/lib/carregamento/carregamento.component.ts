import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { injetarTextos } from '@linkless/ui/core';

/**
 * Carregamento (DSGOV: Loading). Sem `progresso`, gira (indeterminado); com `progresso` (0 a 100), mostra a porcentagem.
 * Tamanhos: pequeno (24px), medio (44px); com progresso, 84px.
 */
@Component({
  selector: 'lk-carregamento',
  templateUrl: './carregamento.component.html',
  styleUrl: './carregamento.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classe()' }
})
export class LkCarregamento {
  readonly tamanho = input<'pequeno' | 'medio'>('pequeno');
  readonly progresso = input<number | null>(null);
  /** Texto lido pelo leitor de tela (padrão: "Carregando…"). */
  readonly rotulo = input<string | null>(null);
  protected readonly textos = injetarTextos();

  readonly valor = computed(() => {
    const p = this.progresso();
    return p === null || Number.isNaN(p) ? null : Math.round(Math.min(100, Math.max(0, p)));
  });
  readonly classe = computed(() => (this.valor() === null ? this.tamanho() : 'com-progresso'));
  readonly texto = computed(() => this.rotulo() ?? this.textos().carregando);
}
