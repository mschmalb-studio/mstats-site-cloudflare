import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { HOME_QUERY } from "@/lib/queries";
import { sanityClient } from "@/lib/sanity";

export type HomeSettings = {
  titleLine1: string | null;
  titleLine2: string | null;
  subtitleLine1: string | null;
  subtitleLine2: string | null;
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
