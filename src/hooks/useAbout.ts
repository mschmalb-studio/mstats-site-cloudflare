import { useSuspenseQuery } from "@tanstack/react-query";
import type { SanityPhoto } from "@/lib/image";
import { panelQueryOptions } from "@/lib/panel";
import { ABOUT_QUERY } from "@/lib/queries";

export type About = {
  name: string | null;
  shortBio: string | null;
  bio: string | null;
  portrait: SanityPhoto | null;
  banner: SanityPhoto | null;
};

// Busca a pessoa cadastrada no painel. Se falhar, a seção só não aparece.
export const aboutQueryOptions = panelQueryOptions<About>("about", ABOUT_QUERY);

export function useAbout() {
  return useSuspenseQuery(aboutQueryOptions).data.data;
}

// Separa um texto do painel em parágrafos (uma linha em branco entre cada um).
export function paragraphs(text: string | null | undefined) {
  return (text ?? "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

// Linha curta terminada em dois-pontos (ex.: "Valores e formas de pagamento:").
export function isSubtitle(paragraph: string) {
  return paragraph.length <= 60 && !paragraph.includes("\n") && paragraph.endsWith(":");
}
