import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { LkGrupoRadio } from './grupo-radio.component';
import { LkRadio } from './radio.component';

@Component({
  imports: [LkGrupoRadio, LkRadio, FormsModule],
  template: `<lk-grupo-radio rotulo="Alternativas" [(ngModel)]="alternativas"><lk-radio [valor]="4">A a D</lk-radio><lk-radio [valor]="5">A a E</lk-radio></lk-grupo-radio>`
})
class Hospedeiro {
  alternativas = 5;
}

describe('LkGrupoRadio', () => {
  it('marca pelo ngModel e devolve o valor escolhido', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const radios = f.nativeElement.querySelectorAll('input[type=radio]') as NodeListOf<HTMLInputElement>;
    expect(radios[1].checked).toBe(true);
    expect(radios[0].name).toBe(radios[1].name);
    radios[0].click();
    await f.whenStable();
    expect(f.componentInstance.alternativas).toBe(4);
  });
});
