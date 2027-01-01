import { useSuspenseQuery } from "@tanstack/react-query";
import { panelQueryOptions } from "@/lib/panel";
import { SITE_QUERY } from "@/lib/queries";

export type SiteSettings = {
  phone: string | null;
  store: { showStore: boolean | null; storeUrl: string | null } | null;
};

// Busca o que o menu e os botões usam. Se falhar, o site abre sem WhatsApp e sem loja.
export const siteQueryOptions = panelQueryOptions<SiteSettings>("siteSettings", SITE_QUERY);

export function useSite() {
  return useSuspenseQuery(siteQueryOptions).data.data;
}
