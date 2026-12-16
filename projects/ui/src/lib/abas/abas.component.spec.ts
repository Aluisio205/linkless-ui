import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkAba } from './aba.component';
import { LkAbas } from './abas.component';

@Component({
  imports: [LkAbas, LkAba],
  template: `
    <lk-abas [(ativa)]="ativa">
      <lk-aba rotulo="Estudos" valor="estudos">conteúdo estudos</lk-aba>
      <lk-aba rotulo="Cronograma" valor="cronograma" desabilitada>conteúdo cronograma</lk-aba>
      <lk-aba rotulo="Gabarito" valor="gabarito" [contador]="3">conteúdo gabarito</lk-aba>
    </lk-abas>
  `
})
class Hospedeiro {
  ativa = signal<string | number>('estudos');
}

describe('LkAbas', () => {
  it('mostra só a aba ativa e liga aba e painel', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const abas = f.nativeElement.querySelectorAll('[role=tab]');
    expect(abas[0].getAttribute('aria-selected')).toBe('true');
    expect(f.nativeElement.textContent).toContain('conteúdo estudos');
    expect(f.nativeElement.textContent).not.toContain('conteúdo gabarito');
    const painel = f.nativeElement.querySelector('[role=tabpanel]:not([hidden])');
    expect(painel.getAttribute('aria-labelledby')).toBe(abas[0].id);
    expect(abas[2].textContent).toContain('3');
  });

  it('seta para a direita pula a desabilitada', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const abas = f.nativeElement.querySelectorAll('[role=tab]');
    abas[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await f.whenStable();
    expect(f.componentInstance.ativa()).toBe('gabarito');
    expect(f.nativeElement.textContent).toContain('conteúdo gabarito');
  });
});
