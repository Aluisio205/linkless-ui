import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

/** Avatar (DSGOV: Avatar): foto, iniciais do nome ou ícone padrão. */
@Component({
  selector: 'lk-avatar',
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'tamanho()', role: 'img', '[attr.aria-label]': 'nome() || null' }
})
export class LkAvatar {
  readonly nome = input('');
  readonly imagem = input<string | null>(null);
  readonly tamanho = input<'pequeno' | 'medio' | 'grande'>('medio');
  protected readonly falhou = signal(false);

  readonly iniciais = computed(() => iniciais(this.nome()));
}

/** Primeira letra do primeiro e do último nome ("Ana Lúcia Souza" → "AS"). */
export function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/).filter(Boolean);
  if (!partes.length) return '';
  const letra = (p: string) => [...p][0]?.toLocaleUpperCase('pt-BR') ?? '';
  return partes.length === 1 ? letra(partes[0]) : letra(partes[0]) + letra(partes[partes.length - 1]);
}
