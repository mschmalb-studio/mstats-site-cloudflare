import { describe, expect, it } from "vitest";
import { type AlbumCover, pickAlbums, type Work, workPhotos } from "@/hooks/useAlbums";

const album = (name: string, works: number) => ({ _id: name, name, works }) as AlbumCover;
const names = (albums: AlbumCover[]) => pickAlbums(albums).map((item) => item.name);

describe("capas dos álbuns", () => {
  it("completa quatro capas com álbuns ainda vazios", () => {
    const albums = [album("a", 3), album("b", 0), album("c", 0), album("d", 0), album("e", 0)];
    expect(names(albums)).toEqual(["a", "b", "c", "d"]);
  });

  it("troca os vazios pelos que já têm trabalhos", () => {
    const albums = [album("a", 3), album("b", 0), album("c", 0), album("d", 0), album("e", 2)];
    expect(names(albums)).toEqual(["a", "e", "b", "c"]);
    expect(names("abcde".split("").map((n) => album(n, 1)))).toHaveLength(5);
  });
});

describe("fotos de um trabalho", () => {
  it("põe a capa primeiro, não repete fotos e completa o texto alternativo", () => {
    const photo = (ref: string, alt: string | null = null) => ({ asset: { _ref: ref }, alt });
    const work = { title: "Carpa", photo: photo("capa", "Carpa no braço") } as Work;
    const gallery = [photo("a"), photo("capa"), photo("b", "Detalhe")];
    expect(workPhotos({ ...work, gallery })).toEqual([
      photo("capa", "Carpa no braço"),
      photo("a", "Carpa no braço"),
      photo("b", "Detalhe"),
    ]);
    expect(workPhotos({ ...work, gallery: null })).toHaveLength(1);
  });
});
