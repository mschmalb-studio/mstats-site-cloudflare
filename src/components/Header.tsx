// HEADER: por cima da abertura fica transparente, só com o menu.
// Quando a abertura termina de passar, ganha fundo, linha e a caveira.
import { useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { HERO_ID } from "@/components/Hero";
import { menuItems, whatsappUrl } from "@/lib/links";
import { useSite } from "@/hooks/useSite";

export function Header({ icon }: { icon: string | null }) {
  const { pathname } = useLocation();
  const site = useSite();
  const items = menuItems(site);
  const whatsapp = whatsappUrl(site?.phone);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [onPaper, setOnPaper] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(HERO_ID);
    if (!hero || !header.current) return setOnPaper(true); // página sem abertura
    const observer = new IntersectionObserver(
      ([entry]) => setOnPaper(!entry?.isIntersecting),
      // Desconta a altura do header: a troca acontece quando a abertura chega nele.
      { rootMargin: `-${header.current.offsetHeight}px 0px 0px 0px` },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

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
