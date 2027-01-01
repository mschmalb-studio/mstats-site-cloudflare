// FOTOS DO PAINEL: pede ao Sanity a foto já recortada no formato certo,
// respeitando o recorte e o ponto de foco marcados no painel.
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { SANITY_DATASET, SANITY_PROJECT_ID } from "@/config/site";

export type SanityPhoto = {
  asset: { _ref: string } | null;
  alt?: string | null;
};

const builder = createImageUrlBuilder({ projectId: SANITY_PROJECT_ID, dataset: SANITY_DATASET });

// "ratio" é largura ÷ altura (4/5, 16/9...). O navegador escolhe a menor largura que serve.
export function photoSrcSet(photo: SanityPhoto, ratio: number, widths: number[]) {
  return widths.map((width) => `${photoUrl(photo, ratio, width)} ${width}w`).join(", ");
}

export function photoUrl(photo: SanityPhoto, ratio: number, width: number) {
  return builder
    .image(photo as SanityImageSource)
    .width(width)
    .height(Math.round(width / ratio))
    .auto("format")
    .url();
}

// Foto inteira, na proporção original (só com o recorte feito à mão no painel, se houver).
export function fullPhotoSrcSet(photo: SanityPhoto) {
  return [720, 1080, 1600, 2200].map((width) => `${fullPhotoUrl(photo, width)} ${width}w`).join();
}

export function fullPhotoUrl(photo: SanityPhoto, width: number) {
  return builder
    .image(photo as SanityImageSource)
    .width(width)
    .fit("max")
    .auto("format")
    .url();
}
