import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, model, output, signal } from '@angular/core';
import { lkId } from '@linkless/ui/core';
import { injetarTextos } from '@linkless/ui/core';
import { LkMensagem } from '@linkless/ui/mensagem';
import { conferirArquivo, tamanhoLegivel } from './arquivos';

/**
 * Envio de arquivos (DSGOV: Upload): arrastar e soltar ou escolher. Confere tipo (`aceitar`) e tamanho (`maxBytes`);
 * o que não passa aparece como erro e fica de fora. `[(arquivos)]` traz a lista; o envio em si é da aplicação.
 */
@Component({
  selector: 'lk-envio',
  imports: [LkMensagem],
  templateUrl: './envio.component.html',
  styleUrl: './envio.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.arrastando]': 'arrastando()', '[class.inativo]': 'desabilitado()' }
})
export class LkEnvio {
  readonly arquivos = model<File[]>([]);
  readonly rotulo = input('');
  readonly ajuda = input('');
  readonly aceitar = input('');
  readonly multiplo = input(true, { transform: booleanAttribute });
  readonly maxBytes = input<number | null>(null);
  readonly desabilitado = input(false, { transform: booleanAttribute });
  /** Progresso por arquivo (nome → 0 a 100), se a aplicação quiser mostrar. */
  readonly progresso = input<Record<string, number>>({});
  readonly recusados = output<{ arquivo: File; motivo: 'tipo' | 'tamanho' }[]>();
  protected readonly textos = injetarTextos();
  protected readonly id = lkId('envio');
  protected readonly arrastando = signal(false);
  protected readonly erros = signal<string[]>([]);
  protected readonly limite = computed(() => (this.maxBytes() === null ? '' : tamanhoLegivel(this.maxBytes()!)));
  protected readonly tamanho = tamanhoLegivel;

  receber(lista: FileList | null): void {
    if (!lista || this.desabilitado()) return;
    const aceitos: File[] = [];
    const recusados: { arquivo: File; motivo: 'tipo' | 'tamanho' }[] = [];
    for (const arquivo of Array.from(lista)) {
      const r = conferirArquivo(arquivo, this.aceitar(), this.maxBytes());
      if (r === 'ok') aceitos.push(arquivo);
      else recusados.push({ arquivo, motivo: r });
    }
    this.erros.set(recusados.map((r) => (r.motivo === 'tipo' ? this.textos().tipoNaoAceito(r.arquivo.name) : this.textos().arquivoGrande(r.arquivo.name, this.limite()))));
    if (recusados.length) this.recusados.emit(recusados);
    if (aceitos.length) this.arquivos.set(this.multiplo() ? [...this.arquivos(), ...aceitos] : aceitos.slice(0, 1));
  }

  escolher(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    this.receber(input.files);
    input.value = '';
  }

  soltar(evento: DragEvent): void {
    evento.preventDefault();
    this.arrastando.set(false);
    this.receber(evento.dataTransfer?.files ?? null);
  }

  sobre(evento: DragEvent): void {
    evento.preventDefault();
    if (!this.desabilitado()) this.arrastando.set(true);
  }

  remover(i: number): void {
    this.arquivos.set(this.arquivos().filter((_, n) => n !== i));
  }
}
