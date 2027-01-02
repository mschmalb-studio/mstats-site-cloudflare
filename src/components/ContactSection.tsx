// CONTATO: foto de ponta a ponta, texto do orçamento, botão do WhatsApp
// e a janela "Atendimento e valores".
import { useRef } from "react";
import { paragraphs } from "@/hooks/useAbout";
import { useContact } from "@/hooks/useContact";
import { useSite } from "@/hooks/useSite";
import { photoSrcSet, photoUrl } from "@/lib/image";
import { whatsappUrl } from "@/lib/links";

export function ContactSection() {
  const contact = useContact();
  const whatsapp = whatsappUrl(useSite()?.phone);
  const details = useRef<HTMLDialogElement>(null);

  const text = paragraphs(contact?.text);
  const detailsText = paragraphs(contact?.details);
  const photo = contact?.photo?.asset ? contact.photo : null;
  if (!text.length && !whatsapp) return null;

  const whatsappButton = whatsapp && (
    <a className="button button-accent" href={whatsapp} target="_blank" rel="noreferrer">
      Chamar no WhatsApp
    </a>
  );

  return (
    <section className="contact">
      {photo && (
        <div className="contact-photo grain">
          <picture>
            <source
              media="(max-width: 1023px)"
              srcSet={photoSrcSet(photo, 1, [640, 960, 1440, 2160])}
              sizes="100vw"
            />
            <img
              src={photoUrl(photo, 16 / 9, 1440)}
              srcSet={photoSrcSet(photo, 16 / 9, [1280, 1920, 2560, 3000])}
              sizes="100vw"
              alt=""
              loading="lazy"
            />
          </picture>
        </div>
      )}

      <div className="contact-box">
        {/* Ponto de chegada do menu. No celular, alinha o fim da seção com o fim da tela. */}
        <span id="contato" className="contact-target" aria-hidden="true" />
        <h2 className="section-title">Peça seu orçamento</h2>
        {text.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className="contact-actions">
          {whatsappButton}
          {detailsText.length > 0 && (
            <button
              type="button"
              className="text-button"
              aria-haspopup="dialog"
              onClick={() => details.current?.showModal()}
            >
              Atendimento e valores
            </button>
          )}
        </div>
      </div>

      {/* O <dialog> já fecha com Esc; tocar fora do texto também fecha. */}
      <dialog
        ref={details}
        className="sheet"
        aria-labelledby="atendimento-e-valores"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="sheet-content">
          <div className="sheet-head">
            <h2 id="atendimento-e-valores" className="section-title">
              Atendimento e valores
            </h2>
            <button
              type="button"
              className="sheet-close"
              aria-label="Fechar"
              onClick={() => details.current?.close()}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" />
              </svg>
            </button>
          </div>
          {detailsText.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="sheet-foot">{whatsappButton}</div>
        </div>
      </dialog>
    </section>
  );
}
