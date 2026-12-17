import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkGrupoDeTags } from './grupo-de-tags.component';

@Component({
  imports: [LkGrupoDeTags],
  template: `
    <lk-grupo-de-tags class="uma" [opcoes]="opcoes" [(value)]="uma" />
    <lk-grupo-de-tags class="varias" multiplo [opcoes]="opcoes" [(value)]="varias" />`
})
class Hospedeiro {
  opcoes = [{ valor: 'a', rotulo: 'A' }, { valor: 'b', rotulo: 'B' }];
  uma = signal<unknown>(null);
  varias = signal<unknown>([]);
}

describe('LkGrupoDeTags', () => {
  it('escolhe uma ou várias', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const botoes = (sel: string) => f.nativeElement.querySelectorAll(`${sel} button`) as NodeListOf<HTMLButtonElement>;
    botoes('.uma')[0].click();
    botoes('.uma')[1].click();
    expect(f.componentInstance.uma()).toBe('b');
    botoes('.uma')[1].click();
    expect(f.componentInstance.uma()).toBeNull();
    botoes('.varias')[0].click();
    botoes('.varias')[1].click();
    await f.whenStable();
    expect(f.componentInstance.varias()).toEqual(['a', 'b']);
    expect(botoes('.varias')[0].getAttribute('aria-pressed')).toBe('true');
  });
});
