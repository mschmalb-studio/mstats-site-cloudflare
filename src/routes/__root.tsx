// ESTRUTURA GERAL: o que vale para todas as páginas (cores, fontes, ícone, idioma).
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useMatch,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { DISPLAY_FONT, SITE_PUBLISHED, UMAMI_DOMAINS, UMAMI_WEBSITE_ID } from "@/config/site";
import { brandQueryOptions } from "@/hooks/useBrand";
import { siteQueryOptions } from "@/hooks/useSite";
import { studioQueryOptions } from "@/hooks/useStudio";
import { brandCssText, googleFontsUrl, resolveBrand } from "@/lib/brand";
import appCss from "../styles.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // O servidor busca as cores e fontes antes de enviar a página, para não "piscar".
  loader: async ({ context }) => {
    const [brand] = await Promise.all([
      context.queryClient.ensureQueryData(brandQueryOptions),
      context.queryClient.ensureQueryData(siteQueryOptions),
      context.queryClient.ensureQueryData(studioQueryOptions),
    ]);
    return brand;
  },
  head: ({ loaderData, matches }) => {
    const brand = resolveBrand(loaderData?.data ?? null);
    const fontUrl = googleFontsUrl([
      DISPLAY_FONT,
      brand.fontHeading,
      brand.fontSubheading,
      brand.fontBody,
    ]);
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        // Cor da barra do navegador no celular: escura sobre a abertura, papel no resto.
        // (Depois de carregada a página, quem cuida dela é o Header.)
        {
          name: "theme-color",
          content: matches.at(-1)?.pathname === "/" ? brand.colorPrimary : brand.colorSecondary,
        },
        // Impede o iPhone de transformar CEP e datas em links de telefone por conta própria.
        { name: "format-detection", content: "telephone=no, date=no, email=no, address=no" },
        // Pede aos buscadores para não mostrarem o site durante a construção.
        ...(SITE_PUBLISHED ? [] : [{ name: "robots", content: "noindex, nofollow" }]),
      ],
      links: [
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        { rel: "stylesheet", href: appCss },
        ...(fontUrl ? [{ rel: "stylesheet", href: fontUrl }] : []),
        { rel: "icon", href: brand.favicon ?? "/favicon.svg" },
      ],
      styles: [{ children: brandCssText(brand) }],
      scripts: UMAMI_WEBSITE_ID
        ? [
            {
              src: "https://cloud.umami.is/script.js",
              defer: true,
              "data-website-id": UMAMI_WEBSITE_ID,
              "data-domains": UMAMI_DOMAINS,
            } as Record<string, string | boolean>,
          ]
        : [],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: () => (
    <StatusPage title="Página não encontrada" text="Este endereço não existe ou mudou de lugar." />
  ),
  errorComponent: () => (
    <StatusPage title="Não foi possível carregar a página" text="Tente de novo em instantes." />
  ),
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { icon, iconLight } = resolveBrand(Route.useLoaderData()?.data ?? null);
  // O álbum funciona como uma janela: termina no convite, sem rodapé.
  const album = useMatch({ from: "/trabalhos/$slug", shouldThrow: false });
  return (
    <QueryClientProvider client={queryClient}>
      <Header icon={icon} />
      {/* O <Outlet /> é o lugar onde cada página aparece. */}
      <Outlet />
      {!album && <Footer icon={iconLight} />}
    </QueryClientProvider>
  );
}

function StatusPage({ title, text }: { title: string; text: string }) {
  return (
    <main className="page">
      <h1 className="page-title">{title}</h1>
      <p className="page-subtitle">{text}</p>
      <a href="/">Voltar ao início</a>
    </main>
  );
}
