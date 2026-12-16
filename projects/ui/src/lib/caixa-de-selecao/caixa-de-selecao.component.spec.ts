import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { LkInterruptor } from '../interruptor/interruptor.component';
import { LkCaixaDeSelecao } from './caixa-de-selecao.component';

@Component({
  imports: [LkCaixaDeSelecao, LkInterruptor, ReactiveFormsModule],
  template: `<lk-caixa-de-selecao [formControl]="caixa">Desconta</lk-caixa-de-selecao><lk-interruptor [formControl]="chave">Lembretes</lk-interruptor>`
})
class Hospedeiro {
  caixa = new FormControl(true);
  chave = new FormControl(false);
}

describe('LkCaixaDeSelecao e LkInterruptor', () => {
  it('ligam com o formulário', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const [caixa, chave] = [...f.nativeElement.querySelectorAll('input')] as HTMLInputElement[];
    expect(caixa.checked).toBe(true);
    expect(chave.getAttribute('role')).toBe('switch');
    caixa.click();
    chave.click();
    expect(f.componentInstance.caixa.value).toBe(false);
    expect(f.componentInstance.chave.value).toBe(true);
  });
});
