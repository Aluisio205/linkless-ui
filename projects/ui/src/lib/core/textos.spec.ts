import { TestBed } from '@angular/core/testing';
import { Injector, runInInjectionContext, signal } from '@angular/core';
import { LkIdioma, injetarTextos, provideLinklessUi } from './textos';

describe('textos', () => {
  it('português por padrão', () => {
    const t = runInInjectionContext(TestBed.inject(Injector), () => injetarTextos());
    expect(t().fechar).toBe('Fechar');
    expect(t().selecionados(2)).toBe('2 selecionados');
  });

  it('segue o idioma (signal) e aceita textos próprios', () => {
    const idioma = signal<LkIdioma>('pt-BR');
    TestBed.configureTestingModule({ providers: [provideLinklessUi({ idioma, textos: { entrar: 'Acessar' } })] });
    const t = runInInjectionContext(TestBed.inject(Injector), () => injetarTextos());
    expect(t().entrar).toBe('Acessar');
    expect(t().fechar).toBe('Fechar');
    idioma.set('en');
    expect(t().fechar).toBe('Close');
    expect(t().entrar).toBe('Acessar');
  });
});
