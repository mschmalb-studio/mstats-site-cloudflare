// RODAPÉ: nome, dados de contato e a caveira grande ao fundo. Aparece em todas as páginas.
import type { ReactNode } from "react";
import { useSite } from "@/hooks/useSite";
import { useStudio } from "@/hooks/useStudio";
import { instagramHandle, phoneLabel, whatsappUrl } from "@/lib/links";

export function Footer({ icon }: { icon: string | null }) {
  const studio = useStudio();
  const phone = useSite()?.phone;
  const whatsapp = whatsappUrl(phone);

  return (
    <footer className="footer">
      {icon && (
        <img className="footer-skull" src={`${icon}?w=1200&auto=format`} alt="" loading="lazy" />
      )}
      {studio?.name && (
        <p className="footer-name">
          {/* Uma palavra por linha, como na abertura. */}
          {studio.name.split(/\s+/).map((word) => (
            <span key={word}>{word} </span>
          ))}
        </p>
      )}
      <dl className="footer-info">
        {studio?.address && (
          <Info title="Endereço">
            {[studio.workplace, studio.address, studio.city].filter(Boolean).map((line) => (
              <span key={line}>{line}</span>
            ))}
          </Info>
        )}
        {studio?.instagram && (
          <Info title="Instagram">
            <a href={studio.instagram} target="_blank" rel="noreferrer">
              {instagramHandle(studio.instagram)}
            </a>
          </Info>
        )}
        {studio?.hours && <Info title="Horário">{studio.hours}</Info>}
        {phone && whatsapp && (
          <Info title="WhatsApp">
            <a href={whatsapp} target="_blank" rel="noreferrer">
              {phoneLabel(phone)}
            </a>
          </Info>
        )}
      </dl>
      {studio?.name && (
        <p className="footer-end">
          © {new Date().getFullYear()} {studio.name}
        </p>
      )}
    </footer>
  );
}

function Info({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <dt>{title}</dt>
      <dd>{children}</dd>
    </div>
  );
}
