import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkHora } from './hora.component';

@Component({
  imports: [LkHora],
  template: `<lk-hora rotulo="Horário" [passo]="passo()" [(value)]="valor" />`
})
class Hospedeiro {
  valor = signal('');
  passo = signal(1);
}

const tecla = (el: Element, key: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));

describe('LkHora', () => {
  it('mascara o que é digitado', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const campo: HTMLInputElement = f.nativeElement.querySelector('input');
    campo.value = '0830';
    campo.dispatchEvent(new Event('input'));
    expect(campo.value).toBe('08:30');
    expect(f.componentInstance.valor()).toBe('08:30');
    campo.value = '25:00';
    campo.dispatchEvent(new Event('input'));
    expect(f.componentInstance.valor()).toBe('');
  });

  it('sobe e desce hora e minutos no painel, no passo escolhido', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    f.componentInstance.valor.set('23:50');
    f.componentInstance.passo.set(15);
    await f.whenStable();
    (f.nativeElement.querySelector('.acao') as HTMLButtonElement).click();
    await f.whenStable();
    const [hora, minuto] = f.nativeElement.querySelectorAll('.parte') as NodeListOf<HTMLInputElement>;
    expect(hora.value).toBe('23');
    tecla(hora, 'ArrowUp');
    await f.whenStable();
    expect(f.componentInstance.valor()).toBe('00:50');
    tecla(minuto, 'ArrowDown');
    await f.whenStable();
    expect(f.componentInstance.valor()).toBe('00:45');
    expect(f.nativeElement.querySelector('input').value).toBe('00:45');
    tecla(minuto, 'Enter');
    await f.whenStable();
    expect(f.nativeElement.querySelector('[role=dialog]')).toBeNull();
  });
});
