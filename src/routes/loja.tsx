// PÁGINA DA LOJA: todos os produtos visíveis no painel.
// O produto aberto (loja.$slug.tsx) aparece por cima dela.
import { createFileRoute, notFound, Outlet, useRouter } from "@tanstack/react-router";
import { PageHead } from "@/components/PageHead";
import { ProductGrid } from "@/components/ProductGrid";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { paragraphs } from "@/hooks/useAbout";
import { productGroups, storeQueryOptions, useStore } from "@/hooks/useStore";

export const Route = createFileRoute("/loja")({
  loader: async ({ context }) => {
    const { data } = await context.queryClient.ensureQueryData(storeQueryOptions);
    if (!data?.products.length) throw notFound();
    return data;
  },
  head: ({ loaderData: store, matches }) => ({
    meta: [
      { title: `${store?.title?.trim() || "Loja"} | ${SITE_NAME}` },
      ...(store?.intro ? [{ name: "description", content: store.intro.trim() }] : []),
    ],
    // Endereço oficial: o da loja ou o do produto aberto.
    links: SITE_URL
      ? [{ rel: "canonical", href: `${SITE_URL}${matches.at(-1)?.pathname ?? "/loja"}` }]
      : [],
  }),
  component: StorePage,
});

function StorePage() {
  const router = useRouter();
  const store = useStore();
  if (!store) return null;
  const groups = productGroups(store.products);
  const shipping = paragraphs(store.shippingInfo);

  return (
    <main className="inner-page">
      <PageHead
        title={store.title?.trim() || "Loja"}
        backTo="/#loja"
        backLabel="Voltar"
        onBack={(event) => {
          // Veio do site: volta para o ponto exato de onde saiu (abertura ou seção Loja).
          // Veio de um link direto: segue o endereço acima, para a seção Loja.
          if (!router.history.canGoBack()) return;
          event.preventDefault();
          router.history.back();
        }}
      />
      {paragraphs(store.intro).map((text) => (
        <p key={text} className="inner-text">
          {text}
        </p>
      ))}
      <div className="product-groups">
        {groups.map(({ name, items }) => (
          <section key={name} className="product-group">
            {/* Sem nenhuma categoria no painel, é uma lista única, sem título. */}
            {(groups.length > 1 || items[0]?.category?.title) && <h2>{name}</h2>}
            <ProductGrid products={items} />
          </section>
        ))}
      </div>
      {shipping.length > 0 && (
        <section className="shipping">
          <h2>Entregas e trocas</h2>
          {shipping.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </section>
      )}
      <Outlet />
    </main>
  );
}
