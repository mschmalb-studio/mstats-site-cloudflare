// SOBRE: bio curta em destaque, bio completa que abre na própria página e foto.
import { useCallback, useRef, useState } from "react";
import { paragraphs, useAbout } from "@/hooks/useAbout";
import { useCloseWhenGone } from "@/hooks/useCloseWhenGone";
import { photoSrcSet, photoUrl } from "@/lib/image";
import { changeWithoutScrollJump, scrollSmoothly, scrollToTopOf } from "@/lib/scroll";

export function AboutSection() {
  const about = useAbout();
  const [open, setOpen] = useState(false);
  const section = useRef<HTMLElement>(null);
  const fullBio = useRef<HTMLDivElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);
  useCloseWhenGone(section, open, close);

  // Abrir: no celular, a tela vai para o começo do texto; no computador, onde tudo
  // cabe ao lado da foto, vai para o começo da seção.
  const handleOpen = () => {
    changeWithoutScrollJump(() => setOpen(true));
    const isPhone = window.matchMedia("(max-width: 760px)").matches;
    fullBio.current?.focus({ preventScroll: true });
    scrollSmoothly();
    (isPhone ? fullBio : section).current?.scrollIntoView({ block: "start" });
  };

  // Fechar: sobe até o começo da seção e só então recolhe o texto.
  const handleClose = () => {
    if (!section.current) return;
    scrollToTopOf(section.current, () => {
      changeWithoutScrollJump(close);
      openButton.current?.focus({ preventScroll: true });
    });
  };

  if (!about) return null;

  const intro = paragraphs(about.shortBio);
  const rest = paragraphs(about.bio);
  const portrait = about.portrait?.asset ? about.portrait : null;
  const banner = about.banner?.asset ? about.banner : portrait;

  return (
    <section ref={section} id="sobre" className={open ? "section about is-open" : "section about"}>
      <h2 className="sr-only">Sobre {about.name}</h2>

      <div className="about-intro">
        {intro.map((text) => (
          <p key={text} className="about-lead">
            {text}
          </p>
        ))}
        {rest.length > 0 && !open && (
          <div className="about-more">
            <span className="stamp" aria-hidden="true" />
            <button
              ref={openButton}
              type="button"
              className="text-button"
              aria-expanded={false}
              aria-controls="bio-completa"
              onClick={handleOpen}
            >
              Saiba mais
            </button>
          </div>
        )}

        <div ref={fullBio} id="bio-completa" className="about-full" tabIndex={-1} hidden={!open}>
          {rest.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {/* O carimbo no canto de baixo marca o fim do texto. */}
          <div className="about-more about-end">
            <button type="button" className="text-button" onClick={handleClose}>
              Fechar
            </button>
            <span className="stamp" aria-hidden="true" />
          </div>
        </div>
      </div>

      {portrait && banner && (
        <div className="about-photo grain">
          <picture>
            <source
              media="(max-width: 760px)"
              srcSet={photoSrcSet(banner, 16 / 9, [640, 960, 1440, 2160])}
              sizes="100vw"
            />
            <img
              src={photoUrl(portrait, 4 / 5, 960)}
              srcSet={photoSrcSet(portrait, 4 / 5, [480, 720, 960, 1440])}
              sizes="40vw"
              alt={portrait.alt ?? ""}
              loading="lazy"
            />
          </picture>
        </div>
      )}
    </section>
  );
}
