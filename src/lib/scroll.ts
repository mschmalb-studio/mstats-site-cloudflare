// Rola até o topo de um elemento e só então faz a ação (ex.: recolher um texto).
// Assim a pessoa vê a página subir, sem o conteúdo sumir no meio do caminho.
export function scrollToTopOf(element: HTMLElement, done: () => void) {
  element.scrollIntoView({ block: "start" });
  let last = window.scrollY;
  let still = 0;
  const started = performance.now();
  const check = () => {
    still = window.scrollY === last ? still + 1 : 0;
    last = window.scrollY;
    // Parada por alguns quadros seguidos, ou no máximo um segundo e meio.
    if (still > 5 || performance.now() - started > 1500) done();
    else requestAnimationFrame(check);
  };
  requestAnimationFrame(check);
}
