// PERGUNTAS QUE O SITE FAZ AO SANITY (escritas em GROQ, a linguagem de busca dele).

// Menu "Identidade Visual" do painel.
export const BRAND_QUERY = `*[_type == "brandSettings"][0]{
  "favicon": favicon.asset->url,
  "icon": iconMain.asset->url,
  "colorPrimary": colorPrimary.hex,
  "colorSecondary": colorSecondary.hex,
  "colorAccent": colorAccent.hex,
  fontHeading,
  fontSubheading,
  fontBody
}`;

// O que aparece em mais de um lugar do site (menu, botões):
// WhatsApp, em "Dados da Empresa", e a chave "Mostrar loja", em "Configurações da Loja".
export const SITE_QUERY = `{
  "phone": *[_type == "companySettings"][0].generalPhone,
  "store": *[_type == "storeSettings"][0]{ showStore, storeUrl }
}`;

// Menu "Página Inicial" do painel. O vídeo do celular vem do "Banco de Recursos",
// do item com o título exato "MS_Video_V" (não mude esse nome no painel).
export const HOME_QUERY = `*[_type == "homeSettings"][0]{
  titleLine1,
  titleLine2,
  subtitleLine1,
  subtitleLine2,
  "image": heroImage{ "url": asset->url, alt },
  "video": heroVideoFile.asset->url,
  "videoMobile": *[_type == "supportAsset" && title == "MS_Video_V"][0].fileAsset.asset->url,
  ctaPrimaryText,
  ctaSecondaryText
}`;

// Menu "Pessoas" do painel: a primeira pessoa cadastrada.
// "Foto de Perfil" aparece em pé no computador; "Foto de Capa / Banner", deitada no celular.
export const ABOUT_QUERY = `*[_type == "person"] | order(_createdAt asc)[0]{
  name,
  shortBio,
  "bio": pt::text(bio),
  "portrait": profileImage{ asset, crop, hotspot, alt },
  "banner": coverImage{ asset, crop, hotspot, alt }
}`;
