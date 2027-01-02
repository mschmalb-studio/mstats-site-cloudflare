import { describe, expect, it } from "vitest";
import { BRAND_DEFAULTS, brandCssText, googleFontsUrl, resolveBrand } from "@/lib/brand";

const empty = {
  favicon: null,
  iconLight: null,
  logoLight: null,
  icon: null,
  colorPrimary: null,
  colorSecondary: null,
  colorAccent: null,
  fontHeading: null,
  fontSubheading: null,
  fontBody: null,
};

describe("cores e fontes da marca", () => {
  it("usa os valores padrão quando o painel está vazio", () => {
    expect(resolveBrand(null).colorPrimary).toBe(BRAND_DEFAULTS.colorPrimary);
    expect(googleFontsUrl([resolveBrand(empty).fontBody])).toBeNull();
  });

  it("usa a cor cadastrada e recusa valores inválidos", () => {
    const brand = resolveBrand({ ...empty, colorAccent: "#ff0000", colorPrimary: "red;}" });
    expect(brandCssText(brand)).toContain("--color-accent:#ff0000");
    expect(brand.colorPrimary).toBe(BRAND_DEFAULTS.colorPrimary);
  });

  it("pede ao Google Fonts só as espessuras que a fonte tem", () => {
    expect(googleFontsUrl(["Lato", "Prata"])).toContain(
      "family=Lato:wght@400;700&family=Prata:wght@400&",
    );
  });
});
