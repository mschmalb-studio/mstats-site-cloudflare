// PERGUNTAS QUE O SITE FAZ AO SANITY (escritas em GROQ, a linguagem de busca dele).

// Menu "Identidade Visual" do painel.
export const BRAND_QUERY = `*[_type == "brandSettings"][0]{
  "favicon": favicon.asset->url,
  "colorPrimary": colorPrimary.hex,
  "colorSecondary": colorSecondary.hex,
  "colorAccent": colorAccent.hex,
  fontHeading,
  fontSubheading,
  fontBody
}`;

// Menu "Página Inicial" do painel.
export const HOME_QUERY = `*[_type == "homeSettings"][0]{
  titleLine1,
  titleLine2,
  subtitleLine1,
  subtitleLine2
}`;
