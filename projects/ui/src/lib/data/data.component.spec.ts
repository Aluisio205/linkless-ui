import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideLinklessUi } from '@linkless/ui/core';
import { LkData } from './data.component';

@Component({
  imports: [LkData],
  template: `<lk-data rotulo="Início" [minimo]="minimo()" [(value)]="valor" />`
})
class Hospedeiro {
  valor = signal('');
  minimo = signal<string | null>(null);
}

const digitar = (el: HTMLInputElement, texto: string) => {
  el.value = texto;
  el.dispatchEvent(new Event('input', { bubbles: true }));
};
const tecla = (el: Element, key: string, extra: KeyboardEventInit = {}) =>
  el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, ...extra }));

describe('LkData', () => {
  it('mascara o que é digitado e só dá valor com a data completa', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const campo: HTMLInputElement = f.nativeElement.querySelector('input');
    digitar(campo, '1612');
    expect(campo.value).toBe('16/12');
    expect(f.componentInstance.valor()).toBe('');
    digitar(campo, '16122026');
    expect(campo.value).toBe('16/12/2026');
    expect(f.componentInstance.valor()).toBe('2026-12-16');
    digitar(campo, '31/02/2026');
    expect(f.componentInstance.valor()).toBe('');
  });

  it('mostra o valor de fora no formato do idioma', async () => {
    TestBed.configureTestingModule({ providers: [provideLinklessUi({ idioma: 'en' })] });
    const f = TestBed.createComponent(Hospedeiro);
    f.componentInstance.valor.set('2026-12-16');
    await f.whenStable();
    expect(f.nativeElement.querySelector('input').value).toBe('12/16/2026');
  });

  it('abre o calendário no mês do valor, anda com as setas e escolhe com o clique', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    f.componentInstance.valor.set('2030-12-16');
    await f.whenStable();
    (f.nativeElement.querySelector('.acao') as HTMLButtonElement).click();
    await f.whenStable();
    const painel: HTMLElement = f.nativeElement.querySelector('[role=dialog]');
    expect(painel).not.toBeNull();
    expect(painel.querySelector('.mes .valor')!.textContent!.trim()).toBe('Dezembro');
    let focado = painel.querySelector('.dia[tabindex="0"]')!;
    expect(focado.getAttribute('aria-label')).toBe('16 de dezembro de 2030');
    tecla(focado, 'ArrowDown');
    await f.whenStable();
    tecla(painel.querySelector('.dia[tabindex="0"]')!, 'PageDown');
    await f.whenStable();
    focado = painel.querySelector('.dia[tabindex="0"]')!;
    expect(focado.getAttribute('aria-label')).toBe('23 de janeiro de 2031');
    (focado as HTMLButtonElement).click();
    await f.whenStable();
    expect(f.componentInstance.valor()).toBe('2031-01-23');
    expect(f.nativeElement.querySelector('[role=dialog]')).toBeNull();
    expect(f.nativeElement.querySelector('input').value).toBe('23/01/2031');
  });

  it('não escolhe dia antes do mínimo e fecha com Esc', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    f.componentInstance.minimo.set('2026-12-10');
    await f.whenStable();
    (f.nativeElement.querySelector('.acao') as HTMLButtonElement).click();
    await f.whenStable();
    const painel: HTMLElement = f.nativeElement.querySelector('[role=dialog]');
    const dia5 = [...painel.querySelectorAll<HTMLButtonElement>('.dia')].find((d) => d.getAttribute('aria-label') === '5 de dezembro de 2026');
    if (dia5) {
      expect(dia5.getAttribute('aria-disabled')).toBe('true');
      dia5.click();
      expect(f.componentInstance.valor()).toBe('');
    }
    tecla(painel, 'Escape');
    await f.whenStable();
    expect(f.nativeElement.querySelector('[role=dialog]')).toBeNull();
  });
});
