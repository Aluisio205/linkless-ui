import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkPeriodo, LkPeriodoDeDatas } from './periodo.component';

@Component({
  imports: [LkPeriodoDeDatas],
  template: `<lk-periodo rotulo="Período" [(value)]="valor" />`
})
class Hospedeiro {
  valor = signal<LkPeriodo>({ de: '', ate: '' });
}

const dia = (raiz: HTMLElement, rotulo: string) =>
  [...raiz.querySelectorAll<HTMLButtonElement>('.dia')].find((b) => b.getAttribute('aria-label') === rotulo)!;

describe('LkPeriodoDeDatas', () => {
  it('digitar as duas pontas preenche o valor', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const [de, ate] = f.nativeElement.querySelectorAll('input') as NodeListOf<HTMLInputElement>;
    de.value = '01122030';
    de.dispatchEvent(new Event('input'));
    ate.value = '3112';
    ate.dispatchEvent(new Event('input'));
    expect(de.value).toBe('01/12/2030');
    expect(f.componentInstance.valor()).toEqual({ de: '2030-12-01', ate: '' });
  });

  it('no calendário, o primeiro clique é o início e o segundo o fim, em qualquer ordem', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    f.componentInstance.valor.set({ de: '2030-12-10', ate: '' });
    await f.whenStable();
    (f.nativeElement.querySelector('.acao') as HTMLButtonElement).click();
    await f.whenStable();
    dia(f.nativeElement, '20 de dezembro de 2030').click();
    await f.whenStable();
    expect(f.componentInstance.valor()).toEqual({ de: '2030-12-20', ate: '' });
    dia(f.nativeElement, '5 de dezembro de 2030').click();
    await f.whenStable();
    expect(f.componentInstance.valor()).toEqual({ de: '2030-12-05', ate: '2030-12-20' });
    expect(f.nativeElement.querySelector('[role=dialog]')).toBeNull();
    const [de, ate] = f.nativeElement.querySelectorAll('input') as NodeListOf<HTMLInputElement>;
    expect([de.value, ate.value]).toEqual(['05/12/2030', '20/12/2030']);
  });
});
