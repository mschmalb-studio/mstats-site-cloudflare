// PÁGINA INICIAL. Por enquanto é só um teste da ligação com o Sanity.
import { createFileRoute } from "@tanstack/react-router";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { homeQueryOptions, useHome } from "@/hooks/useHome";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(homeQueryOptions),
  head: ({ loaderData }) => {
    const home = loaderData?.data;
    const title = joinLines(home?.titleLine1, home?.titleLine2) || SITE_NAME;
    const description = joinLines(home?.subtitleLine1, home?.subtitleLine2);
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

  if (error) {
    return (
      <main className="page">
        <h1 className="page-title">{SITE_NAME}</h1>
        <p className="page-subtitle">Sem conexão com o Sanity. Tente de novo em instantes.</p>
      </main>
    );
  }

  const title = [home?.titleLine1, home?.titleLine2].filter((line) => line?.trim());
  const subtitle = [home?.subtitleLine1, home?.subtitleLine2].filter((line) => line?.trim());

  if (!title.length && !subtitle.length) {
    return (
      <main className="page">
        <h1 className="page-title">{SITE_NAME}</h1>
        <p className="page-subtitle">
          Conectado ao Sanity. Falta preencher e publicar a “Página Inicial” no painel.
        </p>
      </main>
    );
  }

  return (
    <main className="page">
      <h1 className="page-title">
        {(title.length ? title : [SITE_NAME]).map((line, index) => (
          <span key={index}>{line} </span>
        ))}
      </h1>
      {subtitle.map((line, index) => (
        <p key={index} className="page-subtitle">
          {line}
        </p>
      ))}
    </main>
  );
}
