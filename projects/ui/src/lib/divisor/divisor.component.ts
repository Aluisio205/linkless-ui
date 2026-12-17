import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Divisor (DSGOV: Divider): linha horizontal ou vertical, com texto opcional no meio.
 * `tracejado` muda o traço; `espessura` vai de 1 a 4 px (DSGOV: sm, md, lg).
 */
@Component({
  selector: 'lk-divisor',
  templateUrl: './divisor.component.html',
  styleUrl: './divisor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'separator',
    '[attr.aria-orientation]': 'orientacao()',
    '[class]': 'classes()',
    '[style.--espessura.px]': 'espessura()'
  }
})
export class LkDivisor {
  readonly orientacao = input<'horizontal' | 'vertical'>('horizontal');
  readonly texto = input('');
  readonly estilo = input<'continuo' | 'tracejado' | 'pontilhado'>('continuo');
  readonly espessura = input<1 | 2 | 3 | 4>(1);
  protected readonly classes = computed(() => `${this.orientacao()} ${this.estilo()}`);
}
