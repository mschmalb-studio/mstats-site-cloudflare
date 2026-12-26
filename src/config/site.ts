// AJUSTES FIXOS DO SITE
// Tudo o que é deste projeto e não vem do Sanity fica reunido aqui.
// Mude só o que está depois do "=", mantendo as aspas.

// ---- Sanity ----
// Código do projeto (Project ID) e a "gaveta" de conteúdo (dataset). Não são senhas.
export const SANITY_PROJECT_ID = "ihq35zuq";
export const SANITY_DATASET = "production";

// ---- Google ----
// false = o site pede aos buscadores para não aparecer nas buscas (em construção).
// true  = o site pode aparecer. Mude só no lançamento.
export const SITE_PUBLISHED: boolean = false;

// Endereço final do site, sem barra no fim (ex.: "https://meusite.com").
// Deixe "" enquanto não houver domínio.
export const SITE_URL: string = "";

// Nome mostrado na aba do navegador quando o painel ainda não tem um título.
export const SITE_NAME = "MSTATS";

// ---- Estatísticas de visitas (Umami) ----
// Website ID do painel da Umami. Deixe "" para manter a medição desligada.
export const UMAMI_WEBSITE_ID: string = "";
// Só conta visitas neste endereço (ex.: "meusite.com").
export const UMAMI_DOMAINS: string = "";
