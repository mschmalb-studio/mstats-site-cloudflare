// LOCALIZAÇÃO: foto do studio, mapa, endereço e horário.
import { useStudio } from "@/hooks/useStudio";
import { photoSrcSet, photoUrl } from "@/lib/image";
import { mapEmbedUrl } from "@/lib/links";

export function LocationSection() {
  const studio = useStudio();
  if (!studio?.address) return null;

  const { address, city, hours, mapsUrl } = studio;
  const photo = studio.photo?.asset ? studio.photo : null;

  return (
    <section id="localizacao" className={photo ? "section location" : "section"}>
      {photo && (
        <div className="location-photo grain">
          <picture>
            <source
              media="(max-width: 760px)"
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
      <div className="location-info">
        <iframe
          className="location-map"
          src={mapEmbedUrl([address, city].filter(Boolean).join(", "))}
          title="Mapa com a localização do studio"
          loading="lazy"
        />
        <div>
          <h2 className="section-title">Onde me encontrar</h2>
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
      </div>
    </section>
  );
}
