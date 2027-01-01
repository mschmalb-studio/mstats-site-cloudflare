import { useSuspenseQuery } from "@tanstack/react-query";
import type { SanityPhoto } from "@/lib/image";
import { panelQueryOptions } from "@/lib/panel";
import { STUDIO_QUERY } from "@/lib/queries";

export type Studio = {
  address: string | null;
  city: string | null;
  hours: string | null;
  mapsUrl: string | null;
  photo: SanityPhoto | null;
};

// Busca endereço, horário e foto do studio. Se falhar, a seção só não aparece.
export const studioQueryOptions = panelQueryOptions<Studio>("studio", STUDIO_QUERY);

export function useStudio() {
  return useSuspenseQuery(studioQueryOptions).data.data;
}
