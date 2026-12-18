import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { LkMenu, type LkMenuItem } from './menu.component';

@Component({ template: '' })
class Pagina {}

@Component({
  imports: [LkMenu],
  template: `<lk-menu [itens]="itens" [(aberto)]="aberto" />`
})
class Hospedeiro {
  aberto = signal(false);
  itens: LkMenuItem[] = [
    { rotulo: 'Início', rota: '/', exato: true, icone: 'M4 11.5 12 5l8 6.5' },
    { rotulo: 'Concursos', rota: '/concursos', grupo: 'Áreas' },
    { rotulo: 'Saúde', href: 'https://exemplo.com', grupo: 'Áreas' }
  ];
}

describe('LkMenu', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '', component: Pagina }, { path: 'concursos', component: Pagina }])] });
  });

  it('o item exato só fica marcado na própria rota', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await f.whenStable();
    const links = (): HTMLAnchorElement[] => [...f.nativeElement.querySelectorAll('a.link')];
    expect(links()[0].classList).toContain('ativo');
    await router.navigateByUrl('/concursos');
    await f.whenStable();
    expect(links()[0].classList).not.toContain('ativo');
    expect(links()[1].classList).toContain('ativo');
  });

  it('mostra o ícone, o título do grupo e o link externo', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    expect(f.nativeElement.querySelector('a.link svg.icone path').getAttribute('d')).toBe('M4 11.5 12 5l8 6.5');
    expect(f.nativeElement.querySelector('.grupo').textContent).toContain('Áreas');
    expect(f.nativeElement.querySelector('a.link[href="https://exemplo.com"]')).toBeTruthy();
  });

  it('fechado fica inerte; o Esc fecha', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const nav = (): HTMLElement => f.nativeElement.querySelector('nav');
    expect(nav().hasAttribute('inert')).toBe(true);
    f.componentInstance.aberto.set(true);
    await f.whenStable();
    expect(nav().hasAttribute('inert')).toBe(false);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await f.whenStable();
    expect(f.componentInstance.aberto()).toBe(false);
  });
});
