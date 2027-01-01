// TRABALHO ABERTO: foto inteira em tela cheia, com miniaturas e setas.
// Setas da tela: trocam de trabalho. Deslizar o dedo ou setas do teclado: trocam de foto
// e, depois da última, seguem para o próximo trabalho.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { type Work, workPhotos } from "@/hooks/useAlbums";
import { fullPhotoSrcSet, fullPhotoUrl, photoUrl } from "@/lib/image";

const SWIPE = 40; // quanto o dedo precisa andar, em pixels
const PHOTO_SIZES = "(max-width: 760px) 100vw, 75vh"; // largura que a foto ocupa na tela

type Props = { works: Work[]; slug: string; onChange: (slug: string) => void; onClose: () => void };

export function WorkViewer({ works, slug, onChange, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const workIndex = works.findIndex((work) => work.slug === slug);
  const work = works[workIndex];
  const photos = work ? workPhotos(work) : [];
  const photo = photos[photoIndex] ?? photos[0];
  const next = photos[photoIndex + 1];
  const nextSrcSet = next && fullPhotoSrcSet(next);

  // "Layout": fecha antes de sair da tela, e o teclado volta para a foto de onde saiu.
  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  // Adianta a próxima foto, para a troca ser imediata.
  useEffect(() => {
    if (!nextSrcSet) return;
    const image = new Image();
    image.sizes = PHOTO_SIZES;
    image.srcset = nextSrcSet;
  }, [nextSrcSet]);

  if (!work || !photo) return null;

  const neighbor = (step: number) => works[(workIndex + step + works.length) % works.length]!;

  const changeWork = (step: number, atEnd = false) => {
    const target = neighbor(step);
    setPhotoIndex(atEnd ? workPhotos(target).length - 1 : 0);
    onChange(target.slug);
  };

  const changePhoto = (step: number) => {
    if (photos[photoIndex + step]) setPhotoIndex(photoIndex + step);
    else changeWork(step, step < 0);
  };

  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label={work.title}
      onCancel={(event) => {
        event.preventDefault(); // Esc: quem fecha é o endereço da página
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") changePhoto(1);
        if (event.key === "ArrowLeft") changePhoto(-1);
      }}
    >
      <button type="button" className="viewer-close" aria-label="Fechar" onClick={onClose}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      </button>

      <div
        className="viewer-photo"
        onTouchStart={({ touches }) => {
          const finger = touches[0];
          // Com dois dedos é zoom, não deslize.
          touch.current =
            finger && touches.length === 1 ? { x: finger.clientX, y: finger.clientY } : null;
        }}
        onTouchEnd={({ changedTouches }) => {
          const finger = changedTouches[0];
          if (!finger || !touch.current || (window.visualViewport?.scale ?? 1) > 1.01) return;
          const x = finger.clientX - touch.current.x;
          const y = finger.clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(x) > SWIPE && Math.abs(x) > Math.abs(y)) changePhoto(x < 0 ? 1 : -1);
        }}
      >
        {/* "key": cada foto é uma imagem nova, sem a anterior aparecendo enquanto carrega. */}
        <img
          key={photo.asset?._ref}
          src={fullPhotoUrl(photo, 1600)}
          srcSet={fullPhotoSrcSet(photo)}
          sizes={PHOTO_SIZES}
          alt={photo.alt ?? work.title}
        />
      </div>

      <div className="viewer-info">
        <div>
          <h2>{work.title}</h2>
          <p aria-live="polite">
            Foto {photos.indexOf(photo) + 1} de {photos.length}
          </p>
        </div>
        {photos.length > 1 && (
          <div className="viewer-thumbs">
            {photos.map((item, index) => (
              <button
                key={item.asset?._ref}
                type="button"
                aria-label={`Ver foto ${index + 1}`}
                aria-current={item === photo || undefined}
                onClick={() => setPhotoIndex(index)}
              >
                <img src={photoUrl(item, 4 / 5, 180)} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>

      {works.length > 1 && (
        <>
          <Arrow
            area="previous"
            label={`Trabalho anterior: ${neighbor(-1).title}`}
            onClick={() => changeWork(-1)}
          />
          <Arrow
            area="next"
            label={`Próximo trabalho: ${neighbor(1).title}`}
            onClick={() => changeWork(1)}
          />
        </>
      )}
    </dialog>
  );
}

type ArrowProps = { area: "previous" | "next"; label: string; onClick: () => void };

function Arrow({ area, label, onClick }: ArrowProps) {
  return (
    <button
      type="button"
      className="viewer-arrow"
      style={{ gridArea: area }}
      aria-label={label}
      onClick={onClick}
    >
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <path d={area === "next" ? "M4 14h20M16 6l8 8-8 8" : "M24 14H4M12 6l-8 8 8 8"} />
      </svg>
    </button>
  );
}
