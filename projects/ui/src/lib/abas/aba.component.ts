import { booleanAttribute, ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

/** Uma aba do `lk-abas`. O conteúdo só aparece quando ela está ativa. */
@Component({
  selector: 'lk-aba',
  templateUrl: './aba.component.html',
  styleUrl: './aba.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'tabpanel', '[id]': 'idPainel()', '[attr.aria-labelledby]': 'idAba()', '[hidden]': '!ativa()', tabindex: '0' }
})
export class LkAba {
  readonly rotulo = input.required<string>();
  /** Número ao lado do rótulo (ex.: quantos itens). */
  readonly contador = input<number | null>(null);
  readonly desabilitada = input(false, { transform: booleanAttribute });
  /** Valor da aba para `[(ativa)]` do grupo (padrão: a posição). */
  readonly valor = input<string | null>(null);
  /** Controlados pelo `lk-abas`. */
  readonly ativa = signal(false);
  readonly idAba = signal('');
  readonly idPainel = signal('');
}
