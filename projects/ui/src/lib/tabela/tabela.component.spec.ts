import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkCelula } from './coluna';
import { LkTabela } from './tabela.component';

@Component({
  imports: [LkTabela, LkCelula],
  template: `
    <lk-tabela [colunas]="colunas" [linhas]="linhas" selecionavel [(selecionadas)]="marcadas">
      <ng-template lkCelula="pontos" let-linha>{{ linha.pontos }} pts</ng-template>
    </lk-tabela>
  `
})
class Hospedeiro {
  colunas = [{ chave: 'bloco', titulo: 'Bloco', ordenavel: true }, { chave: 'pontos', titulo: 'Pontos', alinhamento: 'direita' as const }];
  linhas = [{ bloco: 'P3', pontos: 82 }, { bloco: 'P1', pontos: 28 }];
  marcadas: unknown[] = [];
}

describe('LkTabela', () => {
  it('usa a célula personalizada, ordena e seleciona', async () => {
    const f = TestBed.createComponent(Hospedeiro);
    await f.whenStable();
    const texto = () => [...f.nativeElement.querySelectorAll('tbody tr')].map((tr) => (tr as HTMLElement).textContent!.replace(/\s+/g, ' ').trim());
    expect(texto()).toEqual(['P3 82 pts', 'P1 28 pts']);
    (f.nativeElement.querySelector('th button') as HTMLButtonElement).click();
    await f.whenStable();
    expect(texto()[0]).toContain('P1');
    expect(f.nativeElement.querySelector('th[aria-sort]').getAttribute('aria-sort')).toBe('ascending');
    (f.nativeElement.querySelector('thead input') as HTMLInputElement).click();
    await f.whenStable();
    expect(f.componentInstance.marcadas).toHaveLength(2);
  });
});
