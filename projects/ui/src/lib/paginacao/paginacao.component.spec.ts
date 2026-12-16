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
    const select: HTMLSelectElement = f.nativeElement.querySelector('select');
    select.value = '50';
    select.dispatchEvent(new Event('change'));
    await f.whenStable();
    expect(f.componentInstance.porPagina()).toBe(50);
    expect(f.componentInstance.pagina()).toBe(1);
  });
});
