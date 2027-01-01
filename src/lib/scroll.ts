import { flushSync } from "react-dom";

// Muda o conteúdo da página sem que o navegador mexa na rolagem por conta própria.
// (Ele tenta "compensar" a altura que some ou aparece, e a página dá um pulo.)
export function changeWithoutScrollJump(change: () => void) {
  const page = document.documentElement;
  const position = window.scrollY;
  page.style.overflowAnchor = "none";
  flushSync(change);
  if (window.scrollY !== position) window.scrollTo({ top: position, behavior: "instant" });
  requestAnimationFrame(() =>
    requestAnimationFrame(() => page.style.removeProperty("overflow-anchor")),
  );
}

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
    if (still > 8 || performance.now() - started > 1500) done();
    else requestAnimationFrame(check);
  };
  requestAnimationFrame(check);
}
