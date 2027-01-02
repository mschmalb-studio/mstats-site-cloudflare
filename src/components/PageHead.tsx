// TOPO DAS PÁGINAS INTERNAS (álbum e loja): nome e caminho de volta.
// No computador aparece o texto; no celular, o X ao lado do nome.
import { useRouter } from "@tanstack/react-router";
import type { MouseEvent } from "react";

type Props = { title: string; backTo: string };

export function PageHead({ title, backTo }: Props) {
  const router = useRouter();

  // Veio do site: volta para o ponto exato de onde saiu.
  // Veio de um link direto: segue o endereço de "backTo".
  const goBack = (event: MouseEvent) => {
    if (!router.history.canGoBack()) return;
    event.preventDefault();
    router.history.back();
  };

  return (
    <div className="inner-head">
      <a className="inner-back" href={backTo} onClick={goBack}>
        <span>Voltar</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      </a>
      <h1>{title}</h1>
    </div>
  );
}
