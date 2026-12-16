import { signal } from '@angular/core';
import type { LkIdioma } from '@linkless/ui';

/** Idioma escolhido no topo do catálogo; a lib lê por `provideLinklessUi`. */
export const idiomaDoCatalogo = signal<LkIdioma>('pt-BR');
