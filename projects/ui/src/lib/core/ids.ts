let contador = 0;

/** Id único para ligar rótulo, ajuda e campo (aria-describedby, for). */
export function lkId(prefixo: string): string {
  return `lk-${prefixo}-${++contador}`;
}
