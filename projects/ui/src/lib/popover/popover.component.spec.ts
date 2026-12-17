import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkPopover } from './popover.component';
import { LkPopoverGatilho } from './popover.directive';

@Component({
  imports: [LkPopover, LkPopoverGatilho],
  template: `<button id="g" [lkPopover]="pop">Ajuda</button><lk-popover #pop titulo="Peso" tipo="info">Texto</lk-popover>`
})
class Hospedeiro {}

describe('LkPopover', () => {
  it('abre no clique, fecha no Esc e devolve o foco', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const g: HTMLButtonElement = f.nativeElement.querySelector('#g');
    g.click();
    await f.whenStable();
    const painel: HTMLElement = f.nativeElement.querySelector('[role=dialog]');
    expect(painel.textContent).toContain('Peso');
    expect(g.getAttribute('aria-expanded')).toBe('true');
    painel.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await f.whenStable();
    expect(f.nativeElement.querySelector('[role=dialog]')).toBeNull();
    expect(document.activeElement).toBe(g);
  });
});
