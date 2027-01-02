// LOCALIZAÇÃO: mapa, endereço, horário e foto do studio.
import { STUDIO_NAME } from "@/config/site";
import { useStudio } from "@/hooks/useStudio";
import { photoSrcSet, photoUrl } from "@/lib/image";
import { mapEmbedUrl } from "@/lib/links";

export function LocationSection() {
  const studio = useStudio();
  if (!studio?.address) return null;

  const { address, city, hours, mapsUrl } = studio;
  const photo = studio.photo?.asset ? studio.photo : null;

  return (
    <section id="localizacao" className="section location">
      {photo && (
        <div className="location-photo grain">
          <picture>
            <source
              media="(max-width: 1023px)"
              srcSet={photoSrcSet(photo, 16 / 9, [640, 960, 1440, 2160])}
              sizes="100vw"
            />
            <img
              src={photoUrl(photo, 4 / 5, 960)}
              srcSet={photoSrcSet(photo, 4 / 5, [480, 720, 960, 1440])}
              sizes="40vw"
              alt={photo.alt ?? ""}
              loading="lazy"
            />
          </picture>
        </div>
      )}
      <h2 className="section-title">Onde me encontrar</h2>
      <div className="location-info">
        {STUDIO_NAME && <h3>{STUDIO_NAME}</h3>}
        <address>
          {address}
          <br />
          {city}
        </address>
        {hours && <p>{hours}</p>}
        {mapsUrl && (
          <a className="text-button" href={mapsUrl} target="_blank" rel="noreferrer">
            Abrir no Google Maps
          </a>
        )}
      </div>
      <iframe
        className="location-map"
        src={mapEmbedUrl([STUDIO_NAME, address, city].filter(Boolean).join(", "))}
        title="Mapa com a localização do studio"
        loading="lazy"
      />
    </section>
  );
}
