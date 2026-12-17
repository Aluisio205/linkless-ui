import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Balão da dica. Criado pela diretiva `lkDica`; não use direto. */
@Component({
  selector: 'lk-dica',
  templateUrl: './dica.component.html',
  styleUrl: './dica.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'tooltip', '[id]': 'id()', '[class]': "posicao() + ' ' + tipo()" }
})
export class LkDicaBalao {
  readonly texto = input('');
  readonly id = input('');
  readonly posicao = input<'cima' | 'baixo' | 'esquerda' | 'direita'>('cima');
  readonly tipo = input<'neutra' | 'info' | 'sucesso' | 'aviso' | 'perigo'>('neutra');
}
