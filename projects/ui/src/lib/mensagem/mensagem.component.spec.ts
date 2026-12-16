import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkBotao } from '../botao/botao.component';
import { LkMensagem } from './mensagem.component';

@Component({
  imports: [LkMensagem, LkBotao],
  template: `<lk-mensagem tipo="perigo" titulo="Erro" fechavel>Sem conexão</lk-mensagem><button lkBotao variante="primario" carregando>Enviar</button>`
})
class Hospedeiro {}

describe('LkMensagem e LkBotao', () => {
  it('mensagem de perigo é um alerta e some ao fechar', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const msg: HTMLElement = f.nativeElement.querySelector('lk-mensagem');
    expect(msg.getAttribute('role')).toBe('alert');
    (msg.querySelector('button') as HTMLButtonElement).click();
    await f.whenStable();
    expect(msg.hidden).toBe(true);
  });

  it('botão carregando avisa o leitor de tela', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const botao: HTMLButtonElement = f.nativeElement.querySelector('[lkBotao]');
    expect(botao.classList).toContain('primario');
    expect(botao.getAttribute('aria-busy')).toBe('true');
    expect(botao.querySelector('[role=progressbar]')).not.toBeNull();
  });
});
