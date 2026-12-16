import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { LkCampo } from './campo.component';

@Component({
  imports: [LkCampo, ReactiveFormsModule],
  template: `<lk-campo rotulo="E-mail" ajuda="Seu e-mail" [estado]="estado()" mensagem="Inválido" tipo="password" [formControl]="controle" />`
})
class Hospedeiro {
  controle = new FormControl('inicial');
  estado = signal<'normal' | 'erro'>('normal');
}

describe('LkCampo', () => {
  it('liga com Reactive Forms nos dois sentidos e mostra rótulo e erro', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const input: HTMLInputElement = f.nativeElement.querySelector('input');
    const label: HTMLLabelElement = f.nativeElement.querySelector('label');
    expect(input.value).toBe('inicial');
    expect(label.htmlFor).toBe(input.id);
    input.value = 'novo';
    input.dispatchEvent(new Event('input'));
    expect(f.componentInstance.controle.value).toBe('novo');
    f.componentInstance.estado.set('erro');
    await f.whenStable();
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(f.nativeElement.textContent).toContain('Inválido');
    expect(input.getAttribute('aria-describedby')?.split(' ')).toHaveLength(2);
  });

  it('desabilita pelo form e mostra/oculta a senha', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const input: HTMLInputElement = f.nativeElement.querySelector('input');
    expect(input.type).toBe('password');
    (f.nativeElement.querySelector('button.acao') as HTMLButtonElement).click();
    await f.whenStable();
    expect(input.type).toBe('text');
    f.componentInstance.controle.disable();
    await f.whenStable();
    expect(input.disabled).toBe(true);
  });
});
