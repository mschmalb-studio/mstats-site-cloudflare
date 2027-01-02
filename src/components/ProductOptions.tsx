// COMPRA: o preço e o botão do produto, ou uma linha para cada variação.
// O pagamento acontece na loja on-line; aqui só ficam os links.
import { formatPrice, isSoldOut, type Product, type ProductOption } from "@/hooks/useStore";

type Props = { product: Product; buttonText: string };

export function ProductOptions({ product, buttonText }: Props) {
  if (product.status === "comingSoon") return <p className="product-soon">Em breve</p>;
  const allSoldOut = product.status === "soldOut";
  // Produto sem variações e esgotado: só o aviso, sem preço.
  // Opção sem nome, preço e link não tem o que mostrar.
  const options = (product.options ?? []).filter(
    ({ name, price, buyUrl }) => name || typeof price === "number" || buyUrl,
  );
  if (isSoldOut(product) && options.length < 2) return <SoldOut />;
  if (!options.length) return null;

  return (
    <ul className="product-options">
      {options.map((option) => (
        <li key={option.key}>
          <span>
            {option.name && <b>{option.name}</b>}
            {typeof option.price === "number" && <span>{formatPrice(option.price)}</span>}
          </span>
          {allSoldOut || option.soldOut ? (
            <SoldOut />
          ) : (
            <BuyLink option={option} title={product.title} text={buttonText} />
          )}
        </li>
      ))}
    </ul>
  );
}

function SoldOut() {
  return (
    <span className="sold-out">
      <span className="stamp" aria-hidden="true" />
      Esgotado
    </span>
  );
}

function BuyLink({ option, title, text }: { option: ProductOption; title: string; text: string }) {
  if (!option.buyUrl?.startsWith("https://")) return null;
  return (
    <a
      className="button button-accent"
      href={option.buyUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`${text}: ${[title, option.name].filter(Boolean).join(", ")}`}
    >
      {text}
    </a>
  );
}
