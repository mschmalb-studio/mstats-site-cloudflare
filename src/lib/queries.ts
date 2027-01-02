// PERGUNTAS QUE O SITE FAZ AO SANITY (escritas em GROQ, a linguagem de busca dele).

// Menu "Identidade Visual" do painel.
export const BRAND_QUERY = `*[_type == "brandSettings"][0]{
  "favicon": favicon.asset->url,
  "icon": iconMain.asset->url,
  "iconLight": iconSecondary.asset->url,
  "logoLight": logoSecondary.asset->url,
  "colorPrimary": colorPrimary.hex,
  "colorSecondary": colorSecondary.hex,
  "colorAccent": colorAccent.hex,
  fontHeading,
  fontSubheading,
  fontBody
}`;

// Produto que pode aparecer: tem foto e endereço, e não está como "Oculto".
const VISIBLE_PRODUCT = `_type == "product" && status != "hidden" &&
  defined(slug.current) && defined(mainImage.asset)`;

// O que aparece em mais de um lugar do site (menu, botões):
// WhatsApp, em "Dados da Empresa", e se a loja está aberta (chave "Mostrar loja"
// ligada em "Configurações da Loja" e pelo menos um produto visível).
export const SITE_QUERY = `{
  "phone": *[_type == "companySettings"][0].generalPhone,
  "storeOpen": *[_type == "storeSettings"][0].showStore == true &&
    count(*[${VISIBLE_PRODUCT}]) > 0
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

// Quais trabalhos entram num álbum: os escolhidos à mão e os das categorias ligadas
// a ele em "Filtrar por Categorias" (e, se houver, com uma das tags do álbum).
const IN_ALBUM = `_type == "project" && defined(mainImage.asset) && (
  _id in ^.manualProjects[]._ref ||
  (category._ref in ^.filterCategories[]._ref &&
    (count(coalesce(^.filterTags, [])) == 0 || count(tags[@ in ^.^.filterTags]) > 0))
)`;

// Menu "Álbuns" do painel: capas da página inicial, na ordem em que foram arrastados.
// O nome curto vem do "Subtítulo"; sem ele, usa o título.
export const ALBUMS_QUERY = `*[_type == "album" && !defined(parentAlbum) && defined(slug.current)]
  | order(orderRank asc, _createdAt asc){
  _id,
  "name": coalesce(subtitle, title),
  "slug": slug.current,
  "works": count(*[${IN_ALBUM}]),
  "cover": coverImage{ asset, crop, hotspot, alt },
  "firstPhoto": *[${IN_ALBUM}] | order(orderRank asc, _createdAt desc)[0].mainImage{ asset, crop, hotspot, alt }
}`;

// Um álbum com os seus trabalhos, na ordem em que foram arrastados (os novos entram no topo).
export const ALBUM_QUERY = `*[_type == "album" && slug.current == $slug][0]{
  "name": coalesce(subtitle, title),
  "slug": slug.current,
  "text": pt::text(body),
  "works": *[${IN_ALBUM}] | order(orderRank asc, _createdAt desc){
    _id,
    title,
    "slug": slug.current,
    "photo": mainImage{ asset, crop, hotspot, alt },
    "gallery": gallery[defined(asset)]{ asset, crop, hotspot, alt }
  }
}`;

// Contato: três itens do "Banco de Recursos", achados pelo título exato
// (não mude esses nomes no painel).
export const CONTACT_QUERY = `{
  "text": pt::text(*[_type == "supportAsset" && title == "Texto para Orçamento"][0].textContent),
  "details": pt::text(
    *[_type == "supportAsset" && title == "Texto para Atendimento e Valores"][0].textContent
  ),
  "photo": *[_type == "supportAsset" && title == "MS_Bancada"][0].imageAsset{ asset, crop, hotspot }
}`;

// Menu "Empresa / Studio" do painel: endereço, horário, redes e foto do ambiente.
// O nome do studio vem de "Local de Trabalho", na primeira pessoa cadastrada.
export const STUDIO_QUERY = `*[_type == "companySettings"][0]{
  "name": legalName,
  "workplace": *[_type == "person"] | order(_createdAt asc)[0].workplace,
  instagram,
  address,
  "city": cityStateZip,
  "hours": openingHours,
  "mapsUrl": googleMapsUrl,
  "photo": environmentImage{ asset, crop, hotspot, alt }
}`;

// Menu "FAQ" do painel, na ordem em que as perguntas foram arrastadas.
export const FAQ_QUERY = `*[_type == "faq" && defined(question)] | order(orderRank asc){
  _id,
  question,
  "answer": pt::text(answer)
}`;

// Menus "Configurações da Loja" e "Produtos", na ordem em que foram arrastados.
// Com a chave "Mostrar loja" desligada, não devolve nada.
export const STORE_QUERY = `*[_type == "storeSettings" && showStore == true][0]{
  title,
  intro,
  storeUrl,
  buttonText,
  shippingInfo,
  "products": *[${VISIBLE_PRODUCT}] | order(orderRank asc){
    _id,
    title,
    "slug": slug.current,
    status,
    "category": category->{ title, "rank": orderRank },
    description,
    featured,
    "photo": mainImage{ asset, crop, hotspot, alt },
    "gallery": gallery[defined(asset)]{ asset, crop, hotspot, alt },
    "options": select(
      hasVariants == true => variants[]{ "key": _key, name, price, buyUrl, soldOut },
      [{ "key": "unico", "name": null, price, buyUrl, "soldOut": false }]
    )
  }
}`;
