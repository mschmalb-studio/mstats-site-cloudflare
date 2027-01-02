// LINKS DO SITE: WhatsApp, loja e itens do menu.
import { WHATSAPP_MESSAGE } from "@/config/site";
import type { SiteSettings } from "@/hooks/useSite";

// Monta o link do WhatsApp com a mensagem pronta, a partir do telefone do painel.
export function whatsappUrl(phone: string | null | undefined, message = WHATSAPP_MESSAGE) {
  const digits = phone?.replace(/\D/g, "") ?? "";
  if (digits.length < 10) return null;
  const number = digits.length <= 11 ? `55${digits}` : digits; // sem código do país: Brasil
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// A loja só existe para o site com a chave "Mostrar loja" ligada e o link preenchido.
// Quando a página da loja for criada, este link passa a apontar para ela.
export function storeLink(site: SiteSettings | null) {
  return site?.store?.showStore ? (site.store.storeUrl ?? null) : null;
}

// Itens do menu, na ordem em que aparecem.
export function menuItems(site: SiteSettings | null) {
  const store = storeLink(site);
  return [
    { label: "Sobre", href: "/#sobre" },
    { label: "Trabalhos", href: "/#trabalhos" },
    { label: "Contato", href: "/#contato" },
    ...(store ? [{ label: "Loja", href: store }] : []),
    { label: "Localização", href: "/#localizacao" },
    { label: "FAQ", href: "/#faq" },
  ];
}

// Mapa do Google já centralizado no endereço do painel (não precisa de chave nem cadastro).
export function mapEmbedUrl(address: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&hl=pt-BR&z=16&output=embed`;
}

// Telefone no formato que as pessoas leem: "+55 11 98398-9616" vira "(11) 98398-9616".
export function phoneLabel(phone: string) {
  const local = phone.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "");
  const parts = /^(\d{2})(\d{4,5})(\d{4})$/.exec(local);
  const foreign = phone.trim().startsWith("+") && !phone.trim().startsWith("+55");
  return parts && !foreign ? `(${parts[1]}) ${parts[2]}-${parts[3]}` : phone;
}

// Nome do perfil a partir do link: "https://www.instagram.com/_mstats" vira "@_mstats".
export function instagramHandle(url: string) {
  const handle = /instagram\.com\/([\w.]+)/i.exec(url)?.[1];
  return handle ? `@${handle}` : "Instagram";
}
