import { ChangeDetectionStrategy, Component, ElementRef, inject, input, output, signal } from '@angular/core';
import { LkAvatar } from '@linkless/ui/avatar';
import { lkId } from '@linkless/ui/core';
import { injetarTextos } from '@linkless/ui/core';

export interface LkUsuario {
  nome: string;
  email?: string;
  imagem?: string | null;
}

/**
 * Entrar (DSGOV: Sign-in): sem `usuario`, o botão "Entrar" (evento `entrar`); com `usuario`, o avatar e o nome,
 * que abrem um menu com os itens do conteúdo (links da conta) e "Sair" (evento `sair`).
 */
@Component({
  selector: 'lk-entrar',
  imports: [LkAvatar],
  templateUrl: './entrar.component.html',
  styleUrl: './entrar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:click)': 'cliqueFora($event)', '(keydown.escape)': 'aberto.set(false)' }
})
export class LkEntrar {
  readonly usuario = input<LkUsuario | null>(null);
  readonly textoEntrar = input<string | null>(null);
  readonly entrar = output<void>();
  readonly sair = output<void>();
  protected readonly textos = injetarTextos();
  protected readonly aberto = signal(false);
  protected readonly id = lkId('conta');
  private readonly elemento = inject(ElementRef<HTMLElement>);

  cliqueFora(evento: MouseEvent): void {
    if (this.aberto() && !this.elemento.nativeElement.contains(evento.target as Node)) this.aberto.set(false);
  }

  sairDaConta(): void {
    this.aberto.set(false);
    this.sair.emit();
  }
}
