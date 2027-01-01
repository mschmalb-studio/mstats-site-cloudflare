// PÁGINA INICIAL: reúne as seções, na ordem em que aparecem.
import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/AboutSection";
import { AlbumsSection } from "@/components/AlbumsSection";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { aboutQueryOptions } from "@/hooks/useAbout";
import { albumsQueryOptions } from "@/hooks/useAlbums";
import { contactQueryOptions } from "@/hooks/useContact";
import { heroLines, homeQueryOptions, useHome } from "@/hooks/useHome";

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    const [home, about] = await Promise.all([
      context.queryClient.ensureQueryData(homeQueryOptions),
      context.queryClient.ensureQueryData(aboutQueryOptions),
      context.queryClient.ensureQueryData(albumsQueryOptions),
      context.queryClient.ensureQueryData(contactQueryOptions),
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

// Lugares reservados para as próximas seções. Cada um sai daqui quando a seção for criada.
const UPCOMING_SECTIONS = [{ id: "faq", title: "FAQ" }];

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
      {UPCOMING_SECTIONS.map((section) => (
        <section key={section.id} id={section.id} className="upcoming">
          <h2>{section.title}</h2>
          <p>Seção em construção</p>
        </section>
      ))}
    </main>
  );
}
