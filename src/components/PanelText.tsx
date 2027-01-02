// TEXTO DO PAINEL: separa em parágrafos e cuida de dois detalhes sozinho:
// a palavra "Instagram" vira link, e uma linha curta terminada em ":" vira subtítulo.
import { isSubtitle, paragraphs } from "@/hooks/useAbout";
import { useStudio } from "@/hooks/useStudio";

export function PanelText({ text }: { text: string | null | undefined }) {
  const instagram = useStudio()?.instagram;

  return paragraphs(text).map((paragraph) =>
    isSubtitle(paragraph) ? (
      <p key={paragraph} className="panel-subtitle">
        {paragraph}
      </p>
    ) : (
      <p key={paragraph}>
        {/* Com parênteses na busca, a própria palavra fica na lista, sempre em posição ímpar. */}
        {paragraph.split(/\b(instagram)\b/i).map((part, index) =>
          instagram && index % 2 === 1 ? (
            <a key={index} href={instagram} target="_blank" rel="noreferrer">
              {part}
            </a>
          ) : (
            part
          ),
        )}
      </p>
    ),
  );
}
