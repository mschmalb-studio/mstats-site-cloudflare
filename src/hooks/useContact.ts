import { useSuspenseQuery } from "@tanstack/react-query";
import type { SanityPhoto } from "@/lib/image";
import { panelQueryOptions } from "@/lib/panel";
import { CONTACT_QUERY } from "@/lib/queries";

export type Contact = {
  text: string | null;
  details: string | null;
  photo: SanityPhoto | null;
};

// Busca os textos e a foto do contato. Se falhar, a seção só não aparece.
export const contactQueryOptions = panelQueryOptions<Contact>("contact", CONTACT_QUERY);

export function useContact() {
  return useSuspenseQuery(contactQueryOptions).data.data;
}
