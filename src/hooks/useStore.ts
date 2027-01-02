import { useSuspenseQuery } from "@tanstack/react-query";
import type { SanityPhoto } from "@/lib/image";
import { panelQueryOptions } from "@/lib/panel";
import { STORE_QUERY } from "@/lib/queries";

// Uma opção de compra: o produto inteiro ou uma variação (tamanho, modelo).
export type ProductOption = {
  key: string;
  name: string | null;
  price: number | null;
  buyUrl: string | null;
  soldOut: boolean | null;
};

export type Product = {
  _id: string;
  title: string;
  slug: string;
  status: "available" | "soldOut" | "comingSoon";
  category: { title: string | null; rank: string | null } | null;
  description: string | null;
  featured: boolean | null;
  photo: SanityPhoto;
  gallery: SanityPhoto[] | null;
  options: ProductOption[] | null;
};

export type Store = {
  title: string | null;
  intro: string | null;
  storeUrl: string | null;
  buttonText: string | null;
  shippingInfo: string | null;
  products: Product[];
};

// Quantos produtos a amostra da página inicial mostra.
const SAMPLE_SIZE = 4;

// Busca a loja inteira. Fechada, sem produtos ou sem conexão: o site segue sem loja.
export const storeQueryOptions = panelQueryOptions<Store>("store", STORE_QUERY);

export function useStore() {
  const store = useSuspenseQuery(storeQueryOptions).data.data;
  return store?.products.length ? store : null;
}

// Amostra: os marcados em "Mostrar na Página Inicial"; sem nenhum, os primeiros da lista.
export function sampleProducts(products: Product[]) {
  const featured = products.filter((product) => product.featured);
  return (featured.length ? featured : products).slice(0, SAMPLE_SIZE);
}

// Grupos da página da loja, na ordem em que as categorias foram arrastadas no painel.
// Produto sem categoria vai para "Outros", sempre no fim.
export function productGroups(products: Product[]) {
  const groups = new Map<string, { name: string; rank: string; items: Product[] }>();
  for (const product of products) {
    const title = product.category?.title?.trim();
    const name = title || "Outros";
    // "~" vem depois de qualquer letra ou número: deixa o grupo por último.
    const group = groups.get(name) ?? {
      name,
      rank: (title && product.category?.rank) || "~",
      items: [],
    };
    group.items.push(product);
    groups.set(name, group);
  }
  return [...groups.values()].sort((a, b) => (a.rank < b.rank ? -1 : a.rank > b.rank ? 1 : 0));
}

// Esgotado: marcado no painel ou com todas as variações esgotadas.
export function isSoldOut({ status, options }: Product) {
  return (
    status === "soldOut" ||
    (status === "available" && !!options?.length && options.every((option) => option.soldOut))
  );
}

// Texto embaixo do nome: o preço, "A partir de" (variações com preços diferentes) ou o aviso.
export function priceLabel(product: Product) {
  if (isSoldOut(product)) return "Esgotado";
  if (product.status === "comingSoon") return "Em breve";
  const prices = (product.options ?? [])
    .filter((option) => !option.soldOut)
    .map((option) => option.price)
    .filter((price): price is number => typeof price === "number");
  if (!prices.length) return null;
  const lowest = formatPrice(Math.min(...prices));
  return new Set(prices).size > 1 ? `A partir de ${lowest}` : lowest;
}

// 120 vira "R$ 120"; 89.9 vira "R$ 89,90".
export function formatPrice(price: number) {
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
  });
}
