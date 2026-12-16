import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkPaginacao } from './paginacao.component';

@Component({
  imports: [LkPaginacao],
  template: `<lk-paginacao [total]="95" [(pagina)]="pagina" [(porPagina)]="porPagina" [opcoesPorPagina]="[10, 50]" />`
})
class Hospedeiro {
  pagina = signal(1);
  porPagina = signal(10);
}

describe('LkPaginacao', () => {
  it('anda pelas páginas e trava nas pontas', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const [anterior, proxima] = [...f.nativeElement.querySelectorAll('button.seta')] as HTMLButtonElement[];
    expect(anterior.disabled).toBe(true);
    proxima.click();
    await f.whenStable();
    expect(f.componentInstance.pagina()).toBe(2);
    expect(f.nativeElement.querySelector('[aria-current=page]').textContent.trim()).toBe('2');
    expect(f.nativeElement.textContent).toContain('11–20 de 95');
  });

  it('trocar itens por página volta para a primeira', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    f.componentInstance.pagina.set(5);
    await f.whenStable();
    const gatilho: HTMLButtonElement = f.nativeElement.querySelector('lk-selecao [role=combobox]');
    expect(gatilho.getAttribute('aria-label')).toBe('Itens por página');
    gatilho.click();
    await f.whenStable();
    const opcao = [...f.nativeElement.querySelectorAll('[role=option]')].find((o: HTMLElement) => o.textContent?.trim() === '50') as HTMLElement;
    opcao.click();
    await f.whenStable();
    expect(f.componentInstance.porPagina()).toBe(50);
    expect(f.componentInstance.pagina()).toBe(1);
  });
});
