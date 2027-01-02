// HEADER: por cima da abertura fica transparente, só com o menu.
// Quando o nome da abertura encosta nele, ganha fundo, linha e a caveira.
import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { HERO_ID } from "@/components/Hero";
import { menuItems, whatsappUrl } from "@/lib/links";
import { useSite } from "@/hooks/useSite";

export function Header({ icon }: { icon: string | null }) {
  // Só muda quando a página nova já está na tela: é nela que o nome da abertura é procurado.
  const pathname = useRouterState({
    select: (state) => (state.resolvedLocation ?? state.location).pathname,
  });
  const site = useSite();
  const items = menuItems(site);
  const whatsapp = whatsappUrl(site?.phone);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [onPaper, setOnPaper] = useState(false);

  useEffect(() => {
    const name = document.querySelector(`#${HERO_ID} h1`);
    if (!name || !header.current) return setOnPaper(true); // página sem abertura
    const limit = header.current.offsetHeight + 1;
    const observer = new IntersectionObserver(
      ([entry]) => setOnPaper(!!entry && entry.boundingClientRect.top < limit),
      // Avisa quando o topo do nome cruza a linha de baixo do header.
      { rootMargin: `-${limit}px 0px 100% 0px`, threshold: [0, 1] },
    );
    observer.observe(name);
    return () => observer.disconnect();
  }, [pathname]);

  // No celular, a barra do navegador acompanha a cor do header.
  useEffect(() => {
    const color = onPaper ? "--color-secondary" : "--color-primary";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue(color));
  }, [onPaper, pathname]);

  const close = () => menu.current?.close();

  return (
    <header ref={header} className={onPaper ? "header is-on-paper" : "header"}>
      <a className="header-brand" href="/#inicio" aria-label="Voltar ao início">
        {icon && <img src={`${icon}?w=132&auto=format`} alt="" width={44} height={44} />}
      </a>

      <nav className="header-nav" aria-label="Principal">
        {items.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="header-menu-button"
        aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
      >
        Menu
      </button>

      {/* Menu do celular: o <dialog> já fecha com Esc e prende o foco sozinho. */}
      <dialog ref={menu} className="menu" aria-label="Menu">
        <button type="button" className="menu-close" onClick={close}>
          Fechar
        </button>
        <nav className="menu-nav" aria-label="Principal">
          {items.map((item) => (
            <a key={item.label} href={item.href} onClick={close}>
              {item.label}
            </a>
          ))}
        </nav>
        {whatsapp && (
          <a className="button button-accent" href={whatsapp} target="_blank" rel="noreferrer">
            Peça um orçamento
          </a>
        )}
      </dialog>
    </header>
  );
}
