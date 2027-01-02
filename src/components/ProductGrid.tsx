// GRADE DE PRODUTOS: usada na amostra da página inicial e na página da loja.
import { isSoldOut, priceLabel, type Product } from "@/hooks/useStore";
import { photoSrcSet, photoUrl } from "@/lib/image";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="products">
      {products.map((product) => {
        const soldOut = isSoldOut(product);
        return (
          <a key={product._id} className="product-card" href={`/loja/${product.slug}`}>
            <img
              src={photoUrl(product.photo, 4 / 5, 720)}
              srcSet={photoSrcSet(product.photo, 4 / 5, [360, 540, 720, 1080])}
              sizes="(max-width: 1100px) 50vw, 25vw"
              alt={product.photo.alt ?? ""}
              loading="lazy"
            />
            {soldOut && <span className="stamp" aria-hidden="true" />}
            <span className="product-label">
              <b>{product.title}</b>
              <span className={soldOut ? "sold-out" : undefined}>{priceLabel(product)}</span>
            </span>
          </a>
        );
      })}
    </div>
  );
}
