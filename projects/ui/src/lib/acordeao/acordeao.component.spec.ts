import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkAcordeaoItem } from './acordeao-item.component';
import { LkAcordeao } from './acordeao.component';

@Component({
  imports: [LkAcordeao, LkAcordeaoItem],
  template: `<lk-acordeao unico><lk-acordeao-item titulo="Um">A</lk-acordeao-item><lk-acordeao-item titulo="Dois">B</lk-acordeao-item></lk-acordeao>`
})
class Hospedeiro {}

describe('LkAcordeao', () => {
  it('com unico, abrir um fecha o outro', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const [b1, b2] = [...f.nativeElement.querySelectorAll('button')] as HTMLButtonElement[];
    b1.click();
    await f.whenStable();
    expect(b1.getAttribute('aria-expanded')).toBe('true');
    b2.click();
    await f.whenStable();
    expect(b1.getAttribute('aria-expanded')).toBe('false');
    expect(b2.getAttribute('aria-expanded')).toBe('true');
  });
});
