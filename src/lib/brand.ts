// CORES E FONTES DA MARCA: confere o que veio do Sanity e prepara para o site usar.
import { DISPLAY_FONT } from "@/config/site";

export type BrandSettings = {
  favicon: string | null;
  icon: string | null;
  iconLight: string | null;
  logoLight: string | null;
  colorPrimary: string | null;
  colorSecondary: string | null;
  colorAccent: string | null;
  fontHeading: string | null;
  fontSubheading: string | null;
  fontBody: string | null;
};

// Valores usados quando um campo está vazio no painel ou o Sanity não responde.
export const BRAND_DEFAULTS = {
  colorPrimary: "#111111",
  colorSecondary: "#F9F9F8",
  colorAccent: "#666666",
  font: "system-ui",
} as const;

// Espessuras que cada fonte do painel tem no Google Fonts. Pedir uma espessura que
// não existe faz a fonte inteira não carregar. Fonte fora da lista usa só a normal (400).
const FONT_WEIGHTS: Record<string, string> = {
  Montserrat: "400;600;800",
  Inter: "400;500;600;800",
  "Plus Jakarta Sans": "400;600;800",
  Prata: "400",
  "Cormorant Garamond": "400;600",
  "DM Serif Display": "400",
  "Playfair Display": "400;600;800",
  Lora: "400;600",
  "EB Garamond": "400;600;800",
  "Open Sans": "400;600;800",
  Lato: "400;700",
  "Source Sans 3": "400;600;800",
};

// Só aceita cor no formato hexadecimal (ex.: #ffffff).
function safeColor(value: string | null | undefined, fallback: string) {
  const color = value?.trim() ?? "";
  return /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(color) ? color : fallback;
}

// Só aceita nomes de fonte simples (letras, números, espaço e hífen).
function safeFont(value: string | null | undefined) {
  const name = value?.trim();
  return name && /^[\p{L}\p{N} -]+$/u.test(name) ? name : BRAND_DEFAULTS.font;
}

// Só aceita imagens que vêm do próprio Sanity.
function safeImage(value: string | null | undefined) {
  return value && /^https:\/\/cdn\.sanity\.io\/[\w/.-]+$/.test(value) ? value : null;
}

export function resolveBrand(data: BrandSettings | null) {
  return {
    favicon: data?.favicon ?? null,
    icon: safeImage(data?.icon),
    iconLight: safeImage(data?.iconLight), // versões para fundo escuro
    logoLight: safeImage(data?.logoLight),
    colorPrimary: safeColor(data?.colorPrimary, BRAND_DEFAULTS.colorPrimary),
    colorSecondary: safeColor(data?.colorSecondary, BRAND_DEFAULTS.colorSecondary),
    colorAccent: safeColor(data?.colorAccent, BRAND_DEFAULTS.colorAccent),
    fontHeading: safeFont(data?.fontHeading),
    fontSubheading: safeFont(data?.fontSubheading),
    fontBody: safeFont(data?.fontBody),
  };
}

export type ResolvedBrand = ReturnType<typeof resolveBrand>;

// Endereço que carrega as fontes escolhidas, direto do Google Fonts.
export function googleFontsUrl(names: string[]) {
  const families = [...new Set(names)].filter((name) => name !== BRAND_DEFAULTS.font).sort();
  if (!families.length) return null;
  const params = families.map(
    (name) =>
      `family=${encodeURIComponent(name).replace(/%20/g, "+")}:wght@${FONT_WEIGHTS[name] ?? "400"}`,
  );
  return `https://fonts.googleapis.com/css2?${params.join("&")}&display=swap`;
}

function fontFamily(name: string) {
  return name === BRAND_DEFAULTS.font
    ? "system-ui, sans-serif"
    : `"${name}", system-ui, sans-serif`;
}

// Entrega as cores e fontes ao styles.css, onde aparecem como var(--color-primary) etc.
export function brandCssText(brand: ResolvedBrand) {
  return `:root{${[
    `--color-primary:${brand.colorPrimary}`,
    `--color-secondary:${brand.colorSecondary}`,
    `--color-accent:${brand.colorAccent}`,
    `--font-heading:${fontFamily(brand.fontHeading)}`,
    `--font-subheading:${fontFamily(brand.fontSubheading)}`,
    `--font-body:${fontFamily(brand.fontBody)}`,
    ...(brand.icon ? [`--brand-icon:url("${brand.icon}?w=240")`] : []),
    `--font-display:${fontFamily(DISPLAY_FONT)}`,
  ].join(";")}}`;
}
