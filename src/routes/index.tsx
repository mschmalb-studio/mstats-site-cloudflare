// PÁGINA INICIAL: reúne as seções, na ordem em que aparecem.
import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/AboutSection";
import { AlbumsSection } from "@/components/AlbumsSection";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { Hero } from "@/components/Hero";
import { LocationSection } from "@/components/LocationSection";
import { StoreSection } from "@/components/StoreSection";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { aboutQueryOptions } from "@/hooks/useAbout";
import { albumsQueryOptions } from "@/hooks/useAlbums";
import { contactQueryOptions } from "@/hooks/useContact";
import { faqQueryOptions } from "@/hooks/useFaq";
import { heroLines, homeQueryOptions, useHome } from "@/hooks/useHome";
import { storeQueryOptions } from "@/hooks/useStore";

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    const [home, about] = await Promise.all([
      context.queryClient.ensureQueryData(homeQueryOptions),
      context.queryClient.ensureQueryData(aboutQueryOptions),
      context.queryClient.ensureQueryData(albumsQueryOptions),
      context.queryClient.ensureQueryData(contactQueryOptions),
      context.queryClient.ensureQueryData(faqQueryOptions),
      context.queryClient.ensureQueryData(storeQueryOptions),
    ]);
    return { home: home.data, about: about.data };
  },
  head: ({ loaderData }) => {
    const home = loaderData?.home;
    const title = joinLines(home?.titleLine1, home?.titleLine2) || SITE_NAME;
    const description = loaderData?.about?.shortBio?.trim();
    return {
      meta: [{ title }, ...(description ? [{ name: "description", content: description }] : [])],
      links: SITE_URL ? [{ rel: "canonical", href: `${SITE_URL}/` }] : [],
    };
  },
  component: Index,
});

function joinLines(...lines: (string | null | undefined)[]) {
  return lines
    .map((line) => line?.trim())
    .filter(Boolean)
    .join(" ");
}

function Index() {
  const { data: home, error } = useHome();

  if (error || !home || !heroLines(home).length) {
    return (
      <main className="page">
        <h1 className="page-title">{SITE_NAME}</h1>
        <p className="page-subtitle">
          {error
            ? "Não foi possível carregar o conteúdo. Tente de novo em instantes."
            : "Falta preencher e publicar a “Página Inicial” no painel."}
        </p>
      </main>
    );
  }

  return (
    <main>
      <Hero home={home} />
      <AboutSection />
      <AlbumsSection />
      <ContactSection />
      <StoreSection />
      <LocationSection />
      <FaqSection />
    </main>
  );
}
