import { useSuspenseQuery } from "@tanstack/react-query";
import { panelQueryOptions } from "@/lib/panel";
import { FAQ_QUERY } from "@/lib/queries";

export type Question = { _id: string; question: string; answer: string | null };

// Busca as perguntas. Se falhar, a seção só não aparece.
export const faqQueryOptions = panelQueryOptions<Question[]>("faq", FAQ_QUERY);

export function useFaq() {
  return useSuspenseQuery(faqQueryOptions).data.data ?? [];
}
