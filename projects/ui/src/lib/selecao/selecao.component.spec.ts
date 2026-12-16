import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkSelecao } from './selecao.component';

@Component({
  imports: [LkSelecao],
  template: `<lk-selecao rotulo="Matéria" [opcoes]="opcoes" [multiplo]="multiplo()" busca [(value)]="valor" />`
})
class Hospedeiro {
  opcoes = [
    { valor: 'mat', rotulo: 'Matemática' },
    { valor: 'por', rotulo: 'Português', desabilitada: true },
    { valor: 'dir', rotulo: 'Direito' }
  ];
  multiplo = signal(false);
  valor = signal<unknown>(null);
}

const tecla = (el: Element, key: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));

describe('LkSelecao', () => {
  it('abre, anda com as setas pulando a desabilitada e escolhe com Enter', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const gatilho: HTMLButtonElement = f.nativeElement.querySelector('[role=combobox]');
    gatilho.click();
    await f.whenStable();
    expect(gatilho.getAttribute('aria-expanded')).toBe('true');
    expect(f.nativeElement.querySelectorAll('[role=option]')).toHaveLength(3);
    tecla(gatilho, 'ArrowDown');
    tecla(gatilho, 'Enter');
    await f.whenStable();
    expect(f.componentInstance.valor()).toBe('dir');
    expect(gatilho.textContent).toContain('Direito');
    expect(f.nativeElement.querySelector('[role=listbox]')).toBeNull();
  });

  it('busca sem acento e escolhe vários', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    f.componentInstance.multiplo.set(true);
    await f.whenStable();
    (f.nativeElement.querySelector('[role=combobox]') as HTMLButtonElement).click();
    await f.whenStable();
    const busca: HTMLInputElement = f.nativeElement.querySelector('input[type=search]');
    busca.value = 'matematica';
    busca.dispatchEvent(new Event('input'));
    await f.whenStable();
    const opcoes = f.nativeElement.querySelectorAll('[role=option]');
    expect(opcoes).toHaveLength(1);
    (opcoes[0] as HTMLElement).click();
    await f.whenStable();
    expect(f.componentInstance.valor()).toEqual(['mat']);
  });

  it('fecha com Esc', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const gatilho: HTMLButtonElement = f.nativeElement.querySelector('[role=combobox]');
    gatilho.click();
    await f.whenStable();
    tecla(gatilho, 'Escape');
    await f.whenStable();
    expect(gatilho.getAttribute('aria-expanded')).toBe('false');
  });
});
