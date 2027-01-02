import { describe, expect, it } from "vitest";
import { heroLines, heroMessage, type HomeSettings } from "@/hooks/useHome";
import { instagramHandle, mapEmbedUrl, menuItems, phoneLabel, whatsappUrl } from "@/lib/links";

describe("abertura", () => {
  const home = {
    titleLine1: "MARCELO SCHMALB TATTOOS ",
    titleLine2: "SÃO PAULO, SP - BRASIL",
    subtitleLine1: "IN LYNWOOD - WA",
    subtitleLine2: null,
  } as HomeSettings;

  it("separa o nome em linhas e mantém a localização inteira", () => {
    expect(heroLines(home)).toEqual(["MARCELO", "SCHMALB", "TATTOOS", "SÃO PAULO, SP - BRASIL"]);
  });

  it("mostra a mensagem só com as linhas preenchidas", () => {
    expect(heroMessage(home)).toEqual(["IN LYNWOOD - WA"]);
    expect(heroMessage({ ...home, subtitleLine1: " " })).toEqual([]);
  });
});

describe("links", () => {
  it("monta o WhatsApp com ou sem o código do país", () => {
    expect(whatsappUrl("+55 11 98398-9616")).toContain("wa.me/5511983989616?text=");
    expect(whatsappUrl("(11) 98398-9616")).toContain("wa.me/5511983989616?text=");
    expect(whatsappUrl(null)).toBeNull();
  });

  it("só mostra a loja no menu quando ela está aberta no painel", () => {
    const labels = (storeOpen: boolean) =>
      menuItems({ phone: null, storeOpen }).map((item) => item.label);
    expect(labels(false)).not.toContain("Loja");
    expect(labels(true)).toContain("Loja");
  });

  it("monta o mapa a partir do endereço do painel", () => {
    const url = new URL(mapEmbedUrl("Rua Marquês de Itu, 408 - Vila Buarque"));
    expect(url.searchParams.get("q")).toBe("Rua Marquês de Itu, 408 - Vila Buarque");
  });

  it("escreve o telefone e o Instagram do jeito que as pessoas leem", () => {
    expect(phoneLabel("+55 11 98398-9616")).toBe("(11) 98398-9616");
    expect(phoneLabel("+1 206 555 0100")).toBe("+1 206 555 0100");
    expect(instagramHandle("https://www.instagram.com/_mstats?igsh=abc")).toBe("@_mstats");
  });
});
