import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import type { SanityPhoto } from "@/lib/image";
import { ABOUT_QUERY } from "@/lib/queries";
import { sanityClient } from "@/lib/sanity";

export type About = {
  name: string | null;
  shortBio: string | null;
  bio: string | null;
  portrait: SanityPhoto | null;
  banner: SanityPhoto | null;
};

// Busca a pessoa cadastrada no painel. Se falhar, a seção só não aparece.
export const aboutQueryOptions = queryOptions({
  queryKey: ["about"],
  queryFn: async () => {
    try {
      const data = await sanityClient.fetch<About | null>(ABOUT_QUERY, {}, { timeout: 10_000 });
      return { data, error: false };
    } catch (error) {
      console.error(error);
      return { data: null, error: true };
    }
  },
  staleTime: 60_000,
});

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
