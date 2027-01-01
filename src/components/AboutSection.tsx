// SOBRE: bio curta em destaque, bio completa que abre na própria página e foto.
import { useEffect, useRef, useState } from "react";
import { paragraphs, useAbout } from "@/hooks/useAbout";
import { photoSrcSet, photoUrl } from "@/lib/image";

export function AboutSection() {
  const about = useAbout();
  const [open, setOpen] = useState(false);
  const fullBio = useRef<HTMLDivElement>(null);

  // No computador a bio abre abaixo da foto: rola só o necessário para ela aparecer.
  useEffect(() => {
    const element = fullBio.current;
    if (open && element && element.getBoundingClientRect().top > window.innerHeight * 0.6) {
      element.scrollIntoView({ block: "nearest" });
    }
  }, [open]);

  if (!about) return null;

  const intro = paragraphs(about.shortBio);
  const rest = paragraphs(about.bio);
  const portrait = about.portrait?.asset ? about.portrait : null;
  const banner = about.banner?.asset ? about.banner : portrait;

  return (
    <section id="sobre" className="section about">
      <h2 className="sr-only">Sobre {about.name}</h2>

      <div className="about-intro">
        {intro.map((text) => (
          <p key={text} className="about-lead">
            {text}
          </p>
        ))}
        {rest.length > 0 && (
          <div className="about-more">
            <span className="stamp" aria-hidden="true" />
            <button
              type="button"
              className="text-button"
              aria-expanded={open}
              aria-controls="bio-completa"
              onClick={() => setOpen(!open)}
            >
              {open ? "Fechar a bio" : "Ler a bio completa"}
            </button>
          </div>
        )}
      </div>

      <div ref={fullBio} id="bio-completa" className="about-full" hidden={!open}>
        {rest.map((text) => (
          <p key={text}>{text}</p>
        ))}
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
