import { describe, expect, it } from "vitest";
import {
  formatPrice,
  isSoldOut,
  priceLabel,
  type Product,
  productGroups,
  sampleProducts,
} from "@/hooks/useStore";

const option = (price: number | null, soldOut = false) => ({
  key: `${price}-${soldOut}`,
  name: "M",
  price,
  buyUrl: "https://loja.exemplo",
  soldOut,
});
const product = (data: Partial<Product>) =>
  ({ status: "available", options: [option(120)], ...data }) as Product;
const plain = (text: string | null) => text?.replace(/\s/g, " ");

describe("loja", () => {
  it("escreve o preço sem centavos quando é redondo", () => {
    expect(plain(formatPrice(1500))).toBe("R$ 1.500");
    expect(plain(formatPrice(89.9))).toBe("R$ 89,90");
  });

  it("usa 'A partir de' só com preços diferentes, sem contar os esgotados", () => {
    expect(plain(priceLabel(product({ options: [option(120), option(90)] })))).toBe(
      "A partir de R$ 90",
    );
    expect(plain(priceLabel(product({ options: [option(120), option(90, true)] })))).toBe("R$ 120");
  });

  it("mostra esgotado quando o produto ou todas as variações acabaram", () => {
    expect(priceLabel(product({ status: "soldOut" }))).toBe("Esgotado");
    expect(isSoldOut(product({ options: [option(1, true), option(2, true)] }))).toBe(true);
    expect(isSoldOut(product({ options: [option(1, true), option(2)] }))).toBe(false);
    expect(priceLabel(product({ status: "comingSoon", options: [option(1, true)] }))).toBe(
      "Em breve",
    );
  });

  it("agrupa na ordem das categorias do painel, com os sem categoria no fim", () => {
    const stickers = { title: "Stickers", rank: "0|b" };
    const prints = { title: "Prints", rank: "0|a" };
    const list = [null, stickers, prints, stickers].map((category) => product({ category }));
    expect(productGroups(list).map(({ name, items }) => [name, items.length])).toEqual([
      ["Prints", 1],
      ["Stickers", 2],
      ["Outros", 1],
    ]);
    expect(productGroups([product({ category: null })])).toHaveLength(1);
  });

  it("monta a amostra com os destacados ou, sem nenhum, com os primeiros", () => {
    const list = [1, 2, 3, 4, 5].map((n) => product({ _id: `${n}` }));
    expect(sampleProducts(list)).toHaveLength(4);
    list[4]!.featured = true;
    expect(sampleProducts(list).map(({ _id }) => _id)).toEqual(["5"]);
  });
});
