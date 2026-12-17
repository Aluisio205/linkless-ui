import { Directive, ElementRef, inject, input } from '@angular/core';
import { LkPopover } from './popover.component';

/** Abre e fecha um `lk-popover` pelo clique: `<button [lkPopover]="pop">`. */
@Directive({
  selector: '[lkPopover]',
  host: {
    'aria-haspopup': 'dialog',
    '[attr.aria-expanded]': 'lkPopover().aberto()',
    '[attr.aria-controls]': 'lkPopover().id()',
    '(click)': 'lkPopover().alternar(elemento.nativeElement)'
  }
})
export class LkPopoverGatilho {
  readonly lkPopover = input.required<LkPopover>();
  protected readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
}
