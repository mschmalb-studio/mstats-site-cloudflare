// PÁGINA DE UM ÁLBUM: nome, texto do painel e a grade de trabalhos.
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { paragraphs } from "@/hooks/useAbout";
import { albumQueryOptions } from "@/hooks/useAlbums";
import { photoSrcSet, photoUrl } from "@/lib/image";

export const Route = createFileRoute("/trabalhos/$slug")({
  loader: async ({ context, params }) => {
    const album = await context.queryClient.ensureQueryData(albumQueryOptions(params.slug));
    if (!album?.works.length) throw notFound();
    return album;
  },
  head: ({ loaderData: album }) => ({
    meta: [
      { title: album ? `${album.name} | ${SITE_NAME}` : SITE_NAME },
      ...(album?.text ? [{ name: "description", content: album.text.trim().slice(0, 155) }] : []),
    ],
    links:
      SITE_URL && album ? [{ rel: "canonical", href: `${SITE_URL}/trabalhos/${album.slug}` }] : [],
  }),
  component: AlbumPage,
});

function AlbumPage() {
  const { slug } = Route.useParams();
  const { data: album } = useSuspenseQuery(albumQueryOptions(slug));
  if (!album) return null;

  return (
    <main className="album-page">
      <div className="album-head">
        {/* No computador aparece o texto; no celular, o X ao lado do nome. */}
        <a className="album-back" href="/#trabalhos">
          <span>Todos os álbuns</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 4l16 16M20 4L4 20" />
          </svg>
        </a>
        <h1>{album.name}</h1>
      </div>
      {paragraphs(album.text).map((text) => (
        <p key={text} className="album-text">
          {text}
        </p>
      ))}
      <div className="works">
        {album.works.map(({ _id, title, photo }, index) => (
          <div key={_id} className="work">
            <img
              src={photoUrl(photo, 4 / 5, 720)}
              srcSet={photoSrcSet(photo, 4 / 5, [360, 540, 720, 1080])}
              sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw"
              alt={photo.alt ?? title}
              loading={index < 4 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>
    </main>
  );
}
