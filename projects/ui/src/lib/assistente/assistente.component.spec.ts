import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkAssistentePasso } from './assistente-passo.component';
import { LkAssistente } from './assistente.component';

@Component({
  imports: [LkAssistente, LkAssistentePasso],
  template: `
    <lk-assistente (concluir)="concluiu = true">
      <lk-assistente-passo rotulo="Dados" [valido]="valido()">etapa 1</lk-assistente-passo>
      <lk-assistente-passo rotulo="Fim">etapa 2</lk-assistente-passo>
    </lk-assistente>
  `
})
class Hospedeiro {
  valido = signal(false);
  concluiu = false;
}

describe('LkAssistente', () => {
  it('só avança com a etapa válida e conclui no fim', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const avancar = () => [...f.nativeElement.querySelectorAll('.acoes button')].pop() as HTMLButtonElement;
    expect(avancar().disabled).toBe(true);
    expect(f.nativeElement.textContent).toContain('etapa 1');
    f.componentInstance.valido.set(true);
    await f.whenStable();
    avancar().click();
    await f.whenStable();
    expect(f.nativeElement.textContent).toContain('etapa 2');
    expect(avancar().textContent).toContain('Concluir');
    avancar().click();
    expect(f.componentInstance.concluiu).toBe(true);
  });
});
