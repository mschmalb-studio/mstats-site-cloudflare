// TRABALHOS: capas dos álbuns, cada uma com o seu nome.
import { Link } from "@tanstack/react-router";
import { type AlbumCover, useAlbums } from "@/hooks/useAlbums";
import { photoSrcSet, photoUrl } from "@/lib/image";

export function AlbumsSection() {
  const albums = useAlbums();
  if (!albums.length) return null;

  return (
    <section id="trabalhos" className="section section-joined">
      <h2 className="section-title">Trabalhos</h2>
      <div className="albums">
        {albums.map((album) =>
          album.works > 0 ? (
            <AlbumCard key={album._id} album={album} />
          ) : (
            <SoonCard key={album._id} name={album.name} />
          ),
        )}
      </div>
    </section>
  );
}

function AlbumCard({ album }: { album: AlbumCover }) {
  const photo = album.cover?.asset ? album.cover : album.firstPhoto;

  return (
    <Link className="album" to="/trabalhos/$slug" params={{ slug: album.slug }}>
      {photo?.asset && (
        <img
          src={photoUrl(photo, 4 / 5, 720)}
          srcSet={photoSrcSet(photo, 4 / 5, [360, 540, 720, 1080])}
          sizes="(max-width: 1100px) 50vw, 25vw"
          alt=""
          loading="lazy"
        />
      )}
      <span className="album-label">
        <b>{album.name}</b>
      </span>
    </Link>
  );
}

// Álbum ainda sem trabalhos: a caveira no lugar da foto, sem link.
function SoonCard({ name }: { name: string }) {
  return (
    <div className="album album-soon">
      <span className="stamp" aria-hidden="true" />
      <span className="album-label">
        <small>Em breve</small>
        <b>{name}</b>
      </span>
    </div>
  );
}
