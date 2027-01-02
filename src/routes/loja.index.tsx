// PÁGINA DA LOJA: todos os produtos visíveis no painel.
import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageHead } from "@/components/PageHead";
import { ProductGrid } from "@/components/ProductGrid";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { paragraphs } from "@/hooks/useAbout";
import { productGroups, storeQueryOptions, useStore } from "@/hooks/useStore";

export const Route = createFileRoute("/loja/")({
  loader: async ({ context }) => {
    const { data } = await context.queryClient.ensureQueryData(storeQueryOptions);
    if (!data?.products.length) throw notFound();
    return data;
  },
  head: ({ loaderData: store }) => ({
    meta: [
      { title: `${store?.title?.trim() || "Loja"} | ${SITE_NAME}` },
      ...(store?.intro ? [{ name: "description", content: store.intro.trim() }] : []),
    ],
    links: SITE_URL ? [{ rel: "canonical", href: `${SITE_URL}/loja` }] : [],
  }),
  component: StorePage,
});

function StorePage() {
  const store = useStore();
  if (!store) return null;
  const groups = productGroups(store.products);
  const shipping = paragraphs(store.shippingInfo);

  return (
    <main className="inner-page">
      <PageHead title={store.title?.trim() || "Loja"} backTo="/" backLabel="Voltar ao início" />
      {paragraphs(store.intro).map((text) => (
        <p key={text} className="inner-text">
          {text}
        </p>
      ))}
      {/* Com uma categoria só (ou nenhuma), é uma lista única, sem títulos. */}
      {groups.length > 1 ? (
        groups.map(({ name, items }) => (
          <section key={name} className="product-group">
            <h2>{name}</h2>
            <ProductGrid products={items} />
          </section>
        ))
      ) : (
        <ProductGrid products={store.products} />
      )}
      {shipping.length > 0 && (
        <section className="shipping">
          <h2>Entregas e trocas</h2>
          {shipping.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </section>
      )}
    </main>
  );
}
