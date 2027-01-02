// LOJA (amostra): até 4 produtos e o botão para a página da loja.
// Só aparece com a loja aberta no painel.
import { Link } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { sampleProducts, useStore } from "@/hooks/useStore";

export function StoreSection() {
  const store = useStore();
  if (!store) return null;

  return (
    <section id="loja" className="section store">
      <h2 className="section-title">{store.title?.trim() || "Loja"}</h2>
      <ProductGrid products={sampleProducts(store.products)} />
      <Link className="button button-accent" to="/loja">
        Veja a loja completa
      </Link>
    </section>
  );
}
