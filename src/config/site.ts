// AJUSTES FIXOS DO SITE
// Tudo o que é deste projeto e não vem do Sanity fica reunido aqui.
// Mude só o que está depois do "=", mantendo as aspas.

// ---- Sanity ----
// Código do projeto (Project ID) e a "gaveta" de conteúdo (dataset). Não são senhas.
export const SANITY_PROJECT_ID = "ihq35zuq";
export const SANITY_DATASET = "production";

// ---- Visual ----
// Fonte do nome na abertura e dos títulos grandes (do Google Fonts).
// As outras fontes são escolhidas no painel, em "Identidade Visual".
export const DISPLAY_FONT = "Anton";

// ---- Studio ----
// Nome do studio onde o artista atende: aparece acima do endereço e é o que o mapa procura.
// Deixe "" para mostrar só o endereço.
export const STUDIO_NAME: string = "LASTRO Tattoo Studio";

// ---- WhatsApp ----
// Mensagem que já vem escrita quando a pessoa toca em "Peça um orçamento".
// O número vem do painel, em "Dados da Empresa".
export const WHATSAPP_MESSAGE = "Olá Marcelo, vim pelo seu site. Gostaria de pedir um orçamento.";
// Mensagem do link "Entre em contato", no fim do FAQ.
export const WHATSAPP_QUESTION = "Olá Marcelo, vim pelo seu site e tenho uma dúvida.";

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
