import { describe, expect, it } from "vitest";
import { isSubtitle, paragraphs } from "@/hooks/useAbout";
import { photoUrl } from "@/lib/image";

describe("sobre", () => {
  it("separa a bio em parágrafos e ignora espaços sobrando", () => {
    expect(paragraphs("Um.\n\nDois.\n \nTrês.\n")).toEqual(["Um.", "Dois.", "Três."]);
    expect(paragraphs(null)).toEqual([]);
  });

  it("trata como subtítulo só uma linha curta terminada em dois-pontos", () => {
    expect(isSubtitle("Valores e formas de pagamento:")).toBe(true);
    expect(isSubtitle("Pagamento via Pix ou cartão.")).toBe(false);
    expect(isSubtitle("R$ 500 - Flashes\nObservação:")).toBe(false);
  });

  it("recorta a foto em volta do ponto de foco marcado no painel", () => {
    const photo = {
      asset: { _ref: "image-abc-3000x4000-jpg" },
      crop: { top: 0, bottom: 0, left: 0, right: 0 },
      hotspot: { x: 0.5, y: 0.3, width: 0.5, height: 0.2 },
    };
    const rect = new URL(photoUrl(photo, 16 / 9, 960)).searchParams.get("rect");
    const [, top = 0, , height = 0] = (rect ?? "").split(",").map(Number);
    expect(top + height / 2).toBeCloseTo(1200, -1);
  });
});
