import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { HOME_QUERY } from "@/lib/queries";
import { sanityClient } from "@/lib/sanity";

export type HomeSettings = {
  titleLine1: string | null;
  titleLine2: string | null;
  subtitleLine1: string | null;
  subtitleLine2: string | null;
  image: { url: string | null; alt: string | null } | null;
  video: string | null;
  videoMobile: string | null;
  ctaPrimaryText: string | null;
  ctaSecondaryText: string | null;
};

// Busca a Página Inicial. "error" separa "sem conexão" de "painel ainda vazio".
export const homeQueryOptions = queryOptions({
  queryKey: ["homeSettings"],
  queryFn: async () => {
    try {
      const data = await sanityClient.fetch<HomeSettings | null>(
        HOME_QUERY,
        {},
        { timeout: 10_000 },
      );
      return { data, error: false };
    } catch (error) {
      console.error(error);
      return { data: null, error: true };
    }
  },
  staleTime: 60_000,
});

export function useHome() {
  return useSuspenseQuery(homeQueryOptions).data;
}

// Linhas da abertura: cada palavra do nome (linha 1 do painel) ocupa uma linha;
// os outros campos ficam inteiros.
export function heroLines(home: HomeSettings) {
  return [
    ...(home.titleLine1?.trim().split(/\s+/) ?? []),
    home.titleLine2?.trim(),
    home.subtitleLine1?.trim(),
    home.subtitleLine2?.trim(),
  ].filter((line): line is string => !!line);
}
