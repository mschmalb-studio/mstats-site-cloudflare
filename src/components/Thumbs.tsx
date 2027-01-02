// MINIATURAS: trocam a foto principal (trabalho aberto e página do produto).
import { photoUrl, type SanityPhoto } from "@/lib/image";

type Props = { photos: SanityPhoto[]; current: SanityPhoto; onSelect: (index: number) => void };

export function Thumbs({ photos, current, onSelect }: Props) {
  if (photos.length < 2) return null;
  return (
    <div className="thumbs">
      {photos.map((photo, index) => (
        <button
          key={photo.asset?._ref}
          type="button"
          aria-label={`Ver foto ${index + 1}`}
          aria-current={photo === current || undefined}
          onClick={() => onSelect(index)}
        >
          <img src={photoUrl(photo, 4 / 5, 180)} alt="" />
        </button>
      ))}
    </div>
  );
}
