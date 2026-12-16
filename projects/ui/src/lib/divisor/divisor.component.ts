import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Divisor (DSGOV: Divider): linha horizontal ou vertical, com texto opcional no meio. */
@Component({
  selector: 'lk-divisor',
  templateUrl: './divisor.component.html',
  styleUrl: './divisor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'separator', '[attr.aria-orientation]': 'orientacao()', '[class]': 'orientacao()' }
})
export class LkDivisor {
  readonly orientacao = input<'horizontal' | 'vertical'>('horizontal');
  readonly texto = input('');
}
