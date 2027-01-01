// FAQ: sanfona de perguntas. O <details> do navegador já abre, fecha e funciona no teclado.
import { paragraphs } from "@/hooks/useAbout";
import { useFaq } from "@/hooks/useFaq";

export function FaqSection() {
  const questions = useFaq();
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
        </div>
      </div>
    </section>
  );
}
