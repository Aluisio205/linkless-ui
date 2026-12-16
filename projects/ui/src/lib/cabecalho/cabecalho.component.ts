import { booleanAttribute, ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { injetarTextos } from '@linkless/ui/core';

/**
 * Cabeçalho (DSGOV: Header): marca (`lkCabecalhoMarca`), título do sistema, ações à direita (`lkCabecalhoAcoes`)
 * e o botão do menu (`menu` emite `abrirMenu`). Com `busca`, um campo que emite `buscar`. `fixo` fica no topo ao rolar.
 */
@Component({
  selector: 'lk-cabecalho',
  templateUrl: './cabecalho.component.html',
  styleUrl: './cabecalho.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'banner', '[class.fixo]': 'fixo()', '[class.buscando]': 'buscaAberta()' }
})
export class LkCabecalho {
  readonly titulo = input('');
  readonly subtitulo = input('');
  readonly menu = input(false, { transform: booleanAttribute });
  readonly menuAberto = input(false, { transform: booleanAttribute });
  readonly busca = input(false, { transform: booleanAttribute });
  readonly fixo = input(true, { transform: booleanAttribute });
  readonly abrirMenu = output<void>();
  readonly buscar = output<string>();
  protected readonly textos = injetarTextos();
  protected readonly buscaAberta = signal(false);

  enviar(evento: Event, campo: HTMLInputElement): void {
    evento.preventDefault();
    this.buscar.emit(campo.value.trim());
  }
}
