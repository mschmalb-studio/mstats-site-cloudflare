// ABERTURA (hero): vídeo em preto e branco de ponta a ponta, mensagem no meio, nome e botões embaixo.
import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { HeroVideo } from "@/components/HeroVideo";
import { heroLines, heroMessage, type HomeSettings } from "@/hooks/useHome";
import { useSite } from "@/hooks/useSite";
import { whatsappUrl } from "@/lib/links";

// O header usa este nome para saber onde a abertura está na página.
export const HERO_ID = "inicio";

export function Hero({ home }: { home: HomeSettings }) {
  const site = useSite();
  const whatsapp = whatsappUrl(site?.phone);
  const lines = heroLines(home);
  const message = heroMessage(home);
  const longest = Math.max(...lines.map((line) => line.length));

  return (
    <section id={HERO_ID} className="hero">
      <HeroVideo video={home.video} videoMobile={home.videoMobile} image={home.image} />
      <div className="hero-content">
        {message.length > 0 && (
          <p className="hero-message">
            {message.map((line, index) => (
              <span key={index}>{line} </span>
            ))}
          </p>
        )}
        <div className="hero-foot">
          <div className="hero-name">
            {/* No celular, a linha mais longa define o tamanho das letras. */}
            <h1 style={{ "--hero-letters": longest } as CSSProperties}>
              {lines.map((line) => (
                <span key={line}>{line} </span>
              ))}
            </h1>
          </div>
          <div className="hero-buttons">
            {whatsapp && (
              <a className="button button-accent" href={whatsapp} target="_blank" rel="noreferrer">
                {home.ctaPrimaryText?.trim() || "Peça um orçamento"}
              </a>
            )}
            {site?.storeOpen && (
              <Link className="button button-paper" to="/loja">
                {home.ctaSecondaryText?.trim() || "Visite minha loja"}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
