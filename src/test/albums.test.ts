import { describe, expect, it } from "vitest";
import { type AlbumCover, pickAlbums } from "@/hooks/useAlbums";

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
