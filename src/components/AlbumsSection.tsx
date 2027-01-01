// TRABALHOS: capas dos álbuns cobertas por uma folha de papel vegetal.
import { useEffect, useRef, useState } from "react";
import { type AlbumCover, useAlbums } from "@/hooks/useAlbums";
import { photoSrcSet, photoUrl } from "@/lib/image";

export function AlbumsSection() {
  const albums = useAlbums();
  // No celular: qual álbum está com a folha levantada pelo toque.
  const [lifted, setLifted] = useState<string | null>(null);

  // A folha volta quando a pessoa rola a página.
  useEffect(() => {
    if (!lifted) return;
    const start = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - start) > 24) setLifted(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lifted]);

  if (!albums.length) return null;

  return (
    <section id="trabalhos" className="section section-joined">
      <h2 className="section-title">Trabalhos</h2>
      <div className="albums">
        {albums.map((album) => (
          <AlbumCard
            key={album._id}
            album={album}
            lifted={lifted === album._id}
            onLift={() => setLifted(album._id)}
          />
        ))}
      </div>
    </section>
  );
}

type CardProps = { album: AlbumCover; lifted: boolean; onLift: () => void };

function AlbumCard({ album, lifted, onLift }: CardProps) {
  const touch = useRef(false);
  const ready = album.works > 0;
  const photo = album.cover?.asset ? album.cover : album.firstPhoto;
  const className = ["album", ready ? "" : "album-soon", lifted ? "is-lifted" : ""].join(" ");

  const content = (
    <>
      {ready && photo?.asset ? (
        <img
          src={photoUrl(photo, 4 / 5, 720)}
          srcSet={photoSrcSet(photo, 4 / 5, [360, 540, 720, 1080])}
          sizes="(max-width: 1100px) 50vw, 25vw"
          alt=""
          loading="lazy"
        />
      ) : (
        <span className="stamp" aria-hidden="true" />
      )}
      <span className="album-label">
        <b>{album.name}</b>
        <small>{ready ? "Ver álbum" : "Em breve"}</small>
      </span>
      <span className="album-sheet" aria-hidden="true">
        <span className="album-label">
          <b>{album.name}</b>
          <small>&nbsp;</small>
        </span>
      </span>
    </>
  );

  // Com mouse, a folha sai ao passar por cima e o clique abre o álbum.
  // Com o dedo, o primeiro toque levanta a folha e o segundo abre o álbum.
  const events = {
    onPointerDown: (event: React.PointerEvent) => {
      touch.current = event.pointerType === "touch";
    },
    onClick: (event: React.MouseEvent) => {
      if (!touch.current || lifted) return;
      event.preventDefault();
      onLift();
    },
  };

  return ready ? (
    <a className={className} href={`/trabalhos/${album.slug}`} {...events}>
      {content}
    </a>
  ) : (
    <div className={className} {...events}>
      {content}
    </div>
  );
}
