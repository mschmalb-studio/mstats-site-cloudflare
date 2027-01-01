// BUSCA NO PAINEL: o jeito padrão de cada parte do site pedir o seu conteúdo ao Sanity.
// "error" separa "sem conexão" de "painel ainda vazio"; quem usa decide o que mostrar.
import { queryOptions } from "@tanstack/react-query";
import { sanityClient } from "@/lib/sanity";

export function panelQueryOptions<Content>(name: string, query: string) {
  return queryOptions({
    queryKey: [name],
    queryFn: async () => {
      try {
        const data = await sanityClient.fetch<Content | null>(query, {}, { timeout: 10_000 });
        return { data, error: false };
      } catch (error) {
        console.error(error);
        return { data: null, error: true };
      }
    },
    staleTime: 60_000,
  });
}
