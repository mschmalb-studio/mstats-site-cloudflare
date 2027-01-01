import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import type { SanityPhoto } from "@/lib/image";
import { CONTACT_QUERY } from "@/lib/queries";
import { sanityClient } from "@/lib/sanity";

export type Contact = {
  text: string | null;
  details: string | null;
  photo: SanityPhoto | null;
};

// Busca os textos e a foto do contato. Se falhar, a seção só não aparece.
export const contactQueryOptions = queryOptions({
  queryKey: ["contact"],
  queryFn: async () => {
    try {
      const data = await sanityClient.fetch<Contact | null>(CONTACT_QUERY, {}, { timeout: 10_000 });
      return { data, error: false };
    } catch (error) {
      console.error(error);
      return { data: null, error: true };
    }
  },
  staleTime: 60_000,
});

export function useContact() {
  return useSuspenseQuery(contactQueryOptions).data.data;
}
