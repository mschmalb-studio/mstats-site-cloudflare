import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import type { SanityPhoto } from "@/lib/image";
import { ALBUM_QUERY, ALBUMS_QUERY } from "@/lib/queries";
import { sanityClient } from "@/lib/sanity";

export type AlbumCover = {
  _id: string;
  name: string;
  slug: string;
  works: number;
  cover: SanityPhoto | null;
  firstPhoto: SanityPhoto | null;
};

export type Work = {
  _id: string;
  title: string;
  slug: string;
  photo: SanityPhoto;
  gallery: SanityPhoto[] | null;
};

export type Album = { name: string; slug: string; text: string | null; works: Work[] };

// Quantas capas a seção mostra no mínimo. Enquanto faltarem álbuns com trabalhos,
// os próximos da lista completam a fileira como "Em breve".
const MINIMUM_COVERS = 4;

// Busca as capas dos álbuns. Se falhar, a seção só não aparece.
export const albumsQueryOptions = queryOptions({
  queryKey: ["albums"],
  queryFn: async () => {
    try {
      const data = await sanityClient.fetch<AlbumCover[]>(ALBUMS_QUERY, {}, { timeout: 10_000 });
      return { data, error: false };
    } catch (error) {
      console.error(error);
      return { data: null, error: true };
    }
  },
  staleTime: 60_000,
});

export function useAlbums() {
  return pickAlbums(useSuspenseQuery(albumsQueryOptions).data.data ?? []);
}

// Primeiro todos os álbuns com trabalhos; depois, só os "Em breve" que faltam.
export function pickAlbums(albums: AlbumCover[]) {
  const ready = albums.filter((album) => album.works > 0);
  const empty = albums.filter((album) => album.works === 0);
  return [...ready, ...empty.slice(0, Math.max(0, MINIMUM_COVERS - ready.length))];
}

// Busca um álbum com os seus trabalhos, pelo endereço (slug).
export const albumQueryOptions = (slug: string) =>
  queryOptions({
    queryKey: ["album", slug],
    queryFn: () => sanityClient.fetch<Album | null>(ALBUM_QUERY, { slug }, { timeout: 10_000 }),
    staleTime: 60_000,
  });

// Fotos do trabalho aberto: a capa primeiro e depois a galeria, sem repetir nenhuma.
// Foto sem "Texto Alternativo" no painel usa o da capa.
export function workPhotos({ photo, gallery, title }: Work): SanityPhoto[] {
  const seen = new Set<string | undefined>();
  return [photo, ...(gallery ?? [])]
    .filter(({ asset }) => asset && !seen.has(asset._ref) && seen.add(asset._ref))
    .map((item) => ({ ...item, alt: item.alt?.trim() || photo.alt?.trim() || title }));
}
