import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { SITE_QUERY } from "@/lib/queries";
import { sanityClient } from "@/lib/sanity";

export type SiteSettings = {
  phone: string | null;
  store: { showStore: boolean | null; storeUrl: string | null } | null;
};

// Busca o que o menu e os botões usam. Se falhar, o site abre sem WhatsApp e sem loja.
export const siteQueryOptions = queryOptions({
  queryKey: ["siteSettings"],
  queryFn: async () => {
    try {
      const data = await sanityClient.fetch<SiteSettings | null>(
        SITE_QUERY,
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

export function useSite() {
  return useSuspenseQuery(siteQueryOptions).data.data;
}
