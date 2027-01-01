import { useSuspenseQuery } from "@tanstack/react-query";
import { panelQueryOptions } from "@/lib/panel";
import { HOME_QUERY } from "@/lib/queries";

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
export const homeQueryOptions = panelQueryOptions<HomeSettings>("homeSettings", HOME_QUERY);

export function useHome() {
  return useSuspenseQuery(homeQueryOptions).data;
}

// Nome, embaixo: cada palavra do "Título - Linha 1" ocupa uma linha;
// o "Título - Linha 2" (localização) fica inteiro.
export function heroLines(home: HomeSettings) {
  return filled([...(home.titleLine1?.trim().split(/\s+/) ?? []), home.titleLine2]);
}

// Mensagem no meio da abertura: as duas linhas do "Subtítulo". Vazias, não aparece nada.
export function heroMessage(home: HomeSettings) {
  return filled([home.subtitleLine1, home.subtitleLine2]);
}

function filled(lines: (string | null | undefined)[]) {
  return lines.map((line) => line?.trim()).filter((line): line is string => !!line);
}
