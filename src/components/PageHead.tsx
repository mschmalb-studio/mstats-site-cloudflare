// TOPO DAS PÁGINAS INTERNAS (álbum, loja, produto): nome e caminho de volta.
// No computador aparece o texto; no celular, o X ao lado do nome.
import type { MouseEvent } from "react";

type Props = {
  title: string;
  backTo: string;
  backLabel: string;
  onBack?: (event: MouseEvent) => void;
};

export function PageHead({ title, backTo, backLabel, onBack }: Props) {
  return (
    <div className="inner-head">
      <a className="inner-back" href={backTo} onClick={onBack}>
        <span>{backLabel}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      </a>
      <h1>{title}</h1>
    </div>
  );
}
