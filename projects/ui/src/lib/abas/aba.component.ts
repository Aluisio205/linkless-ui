import { booleanAttribute, ChangeDetectionStrategy, Component, contentChild, Directive, input, signal, TemplateRef } from '@angular/core';

/** Ícone da aba: `<ng-template lkAbaIcone><svg>...</svg></ng-template>` dentro do `lk-aba`. */
@Directive({ selector: 'ng-template[lkAbaIcone]' })
export class LkAbaIcone {}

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
  readonly icone = contentChild(LkAbaIcone, { read: TemplateRef });
  /** Controlados pelo `lk-abas`. */
  readonly ativa = signal(false);
  readonly idAba = signal('');
  readonly idPainel = signal('');
}
