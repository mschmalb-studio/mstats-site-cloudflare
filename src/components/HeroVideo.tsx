// VÍDEO DA ABERTURA. A foto do painel ("Imagem de Fundo") entra no lugar quando o vídeo
// não pode tocar: economia de bateria, falha ou pessoa que prefere menos movimento.
import { useEffect, useRef, useState } from "react";
import type { HomeSettings } from "@/hooks/useHome";

type Props = Pick<HomeSettings, "video" | "videoMobile" | "image">;

export function HeroVideo({ video, videoMobile, image }: Props) {
  const player = useRef<HTMLVideoElement>(null);
  const hasVideo = !!(video || videoMobile);
  const [state, setState] = useState<"waiting" | "playing" | "photo">(
    hasVideo ? "waiting" : "photo",
  );

  useEffect(() => {
    const element = player.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setState("photo");
    element.muted = true; // os navegadores só tocam sozinhos vídeos sem som
    element.play().catch((error: unknown) => {
      // AbortError = a página foi trocada no meio do carregamento, não é falha do vídeo.
      if (!(error instanceof DOMException && error.name === "AbortError")) setState("photo");
    });
  }, []);

  return (
    <div className="hero-media grain">
      {hasVideo && state !== "photo" && (
        <video
          ref={player}
          className={state === "playing" ? "is-playing" : undefined}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setState("playing")}
        >
          {videoMobile && <source src={videoMobile} media="(max-width: 760px)" />}
          <source src={video ?? videoMobile ?? undefined} />
        </video>
      )}
      {state === "photo" && image?.url && (
        <img
          src={`${image.url}?w=1600&auto=format`}
          srcSet={[800, 1600, 2400]
            .map((width) => `${image.url}?w=${width}&auto=format ${width}w`)
            .join(", ")}
          sizes="100vw"
          alt={image.alt ?? ""}
        />
      )}
    </div>
  );
}
