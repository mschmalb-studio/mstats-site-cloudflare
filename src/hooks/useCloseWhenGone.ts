import { useEffect, type RefObject } from "react";
import { flushSync } from "react-dom";

// Fecha sozinho um conteúdo aberto quando a pessoa já passou para outra seção.
// Espera a rolagem parar e compensa a altura que sumiu, para a página não pular.
export function useCloseWhenGone(
  section: RefObject<HTMLElement | null>,
  open: boolean,
  close: () => void,
) {
  useEffect(() => {
    const element = section.current;
    if (!open || !element) return;
    let timer: number | undefined;

    const closeIfGone = () => {
      const { top, bottom } = element.getBoundingClientRect();
      if (bottom > 0 && top < window.innerHeight) return; // ainda está na tela
      const page = document.documentElement;
      const next = element.nextElementSibling;
      const before = next?.getBoundingClientRect().top ?? 0;
      page.style.overflowAnchor = "none";
      flushSync(close);
      const moved = (next?.getBoundingClientRect().top ?? 0) - before;
      if (bottom <= 0 && moved) window.scrollBy({ top: moved, behavior: "instant" });
      requestAnimationFrame(() => page.style.removeProperty("overflow-anchor"));
    };
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(closeIfGone, 180);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [section, open, close]);
}
