// TRABALHOS: capas dos álbuns cobertas por uma folha de papel vegetal.
import { useEffect, useState } from "react";
import { type AlbumCover, useAlbums } from "@/hooks/useAlbums";
import { photoSrcSet, photoUrl } from "@/lib/image";

export function AlbumsSection() {
  const albums = useAlbums();
  // No celular: qual álbum está com a folha levantada pelo dedo.
  const [lifted, setLifted] = useState<string | null>(null);

  // Ao voltar de um álbum, o celular mostra a página como estava: cobre tudo de novo.
  useEffect(() => {
    const cover = () => setLifted(null);
    window.addEventListener("pageshow", cover);
    return () => window.removeEventListener("pageshow", cover);
  }, []);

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
            onCover={() => setLifted(null)}
          />
        ))}
      </div>
    </section>
  );
}

type CardProps = {
  album: AlbumCover;
  lifted: boolean;
  onLift: () => void;
  onCover: () => void;
};

function AlbumCard({ album, lifted, onLift, onCover }: CardProps) {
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

  // Com mouse, quem levanta a folha é o CSS. Com o dedo: encostar levanta, soltar abre
  // o álbum e rolar cobre de novo (o navegador avisa a rolagem com "pointercancel").
  const events = {
    onPointerDown: (event: React.PointerEvent) => {
      if (event.pointerType === "touch") onLift();
    },
    onPointerCancel: onCover,
    // No "Em breve" não há o que abrir: a caveira fica à mostra um instante.
    onPointerUp: ready ? undefined : () => window.setTimeout(onCover, 1200),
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
