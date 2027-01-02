// FAQ: sanfona de perguntas. O <details> do navegador já abre, fecha e funciona no teclado.
import { WHATSAPP_QUESTION } from "@/config/site";
import { paragraphs } from "@/hooks/useAbout";
import { useFaq } from "@/hooks/useFaq";
import { useSite } from "@/hooks/useSite";
import { whatsappUrl } from "@/lib/links";

export function FaqSection() {
  const questions = useFaq();
  const whatsapp = whatsappUrl(useSite()?.phone, WHATSAPP_QUESTION);
  if (!questions.length) return null;

  return (
    <section id="faq" className="section section-joined">
      <div className="faq">
        <h2 className="section-title">Perguntas frequentes</h2>
        <div>
          {questions.map(({ _id, question, answer }) => (
            <details key={_id} className="faq-item">
              <summary>{question}</summary>
              <div className="faq-answer">
                {paragraphs(answer).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </details>
          ))}
          {whatsapp && (
            <p className="faq-end">
              Tem alguma outra dúvida?{" "}
              <a className="text-button" href={whatsapp} target="_blank" rel="noreferrer">
                Entre em contato.
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
