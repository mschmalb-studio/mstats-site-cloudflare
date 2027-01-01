import { describe, expect, it } from "vitest";
import { heroLines, type HomeSettings } from "@/hooks/useHome";
import { menuItems, storeLink, whatsappUrl } from "@/lib/links";

describe("abertura", () => {
  it("separa o nome em linhas e ignora campos vazios", () => {
    const home = {
      titleLine1: "MARCELO SCHMALB ",
      titleLine2: "TATTOOS",
      subtitleLine1: "SÃO PAULO, SP - BRASIL",
      subtitleLine2: null,
    } as HomeSettings;
    expect(heroLines(home)).toEqual(["MARCELO", "SCHMALB", "TATTOOS", "SÃO PAULO, SP - BRASIL"]);
  });
});

describe("links", () => {
  it("monta o WhatsApp com ou sem o código do país", () => {
    expect(whatsappUrl("+55 11 98398-9616")).toContain("wa.me/5511983989616?text=");
    expect(whatsappUrl("(11) 98398-9616")).toContain("wa.me/5511983989616?text=");
    expect(whatsappUrl(null)).toBeNull();
  });

  it("só mostra a loja com a chave ligada", () => {
    const store = { showStore: false, storeUrl: "https://loja.exemplo" };
    expect(storeLink({ phone: null, store })).toBeNull();
    expect(menuItems({ phone: null, store }).map((item) => item.label)).not.toContain("Loja");
    const on = { phone: null, store: { ...store, showStore: true } };
    expect(menuItems(on).map((item) => item.label)).toContain("Loja");
  });
});
