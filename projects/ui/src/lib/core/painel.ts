/**
 * Mostra um painel (calendário, relógio) logo abaixo da âncora, na camada de cima do navegador (popover):
 * assim ele não é cortado por modais nem por áreas com rolagem. Acompanha a rolagem e o tamanho da tela
 * e sobe para cima do campo quando não cabe embaixo. Devolve a função que esconde o painel.
 * Sem suporte a popover, o painel fica onde o CSS o puser (abaixo do campo).
 */
export function mostrarPainel(painel: HTMLElement, ancora: HTMLElement): () => void {
  const comPopover = typeof painel.showPopover === 'function';
  if (!comPopover) return () => {};
  try {
    painel.showPopover();
  } catch {
    return () => {};
  }
  const posicionar = () => {
    const r = ancora.getBoundingClientRect();
    const { offsetWidth: largura, offsetHeight: altura } = painel;
    let topo = r.bottom + 4;
    if (topo + altura > innerHeight - 8 && r.top - 4 - altura >= 8) topo = r.top - 4 - altura;
    painel.style.top = `${topo}px`;
    painel.style.left = `${Math.max(8, Math.min(r.left, innerWidth - largura - 8))}px`;
  };
  posicionar();
  addEventListener('scroll', posicionar, true);
  addEventListener('resize', posicionar);
  return () => {
    removeEventListener('scroll', posicionar, true);
    removeEventListener('resize', posicionar);
    try {
      painel.hidePopover();
    } catch {
      /* já fechado */
    }
  };
}
