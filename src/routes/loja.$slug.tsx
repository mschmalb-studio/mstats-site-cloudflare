// PÁGINA DE UM PRODUTO: fotos, preço, variações e os links para a loja on-line.
import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { PageHead } from "@/components/PageHead";
import { ProductOptions } from "@/components/ProductOptions";
import { Thumbs } from "@/components/Thumbs";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { paragraphs } from "@/hooks/useAbout";
import { workPhotos } from "@/hooks/useAlbums";
import { storeQueryOptions, useStore } from "@/hooks/useStore";
import { fullPhotoSrcSet, fullPhotoUrl } from "@/lib/image";

export const Route = createFileRoute("/loja/$slug")({
  loader: async ({ context, params }) => {
    const { data } = await context.queryClient.ensureQueryData(storeQueryOptions);
    const product = data?.products.find(({ slug }) => slug === params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData: product }) => ({
    meta: [
      { title: product ? `${product.title} | ${SITE_NAME}` : SITE_NAME },
      ...(product?.description
        ? [{ name: "description", content: product.description.trim().slice(0, 155) }]
        : []),
    ],
    links:
      SITE_URL && product ? [{ rel: "canonical", href: `${SITE_URL}/loja/${product.slug}` }] : [],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const store = useStore();
  const [photoIndex, setPhotoIndex] = useState(0);
  const product = store?.products.find((item) => item.slug === slug);
  if (!store || !product) return null;

  const photos = workPhotos(product);
  const photo = photos[photoIndex] ?? product.photo;
  const shipping = paragraphs(store.shippingInfo);

  return (
    <main className="inner-page product">
      <PageHead title={product.title} backTo="/loja" backLabel="Voltar à loja" />
      <div className="product-columns">
        <div className="product-photos">
          <img
            key={photo.asset?._ref}
            src={fullPhotoUrl(photo, 1080)}
            srcSet={fullPhotoSrcSet(photo)}
            sizes="(max-width: 760px) 100vw, 55vw"
            alt={photo.alt ?? product.title}
          />
          <Thumbs photos={photos} current={photo} onSelect={setPhotoIndex} />
        </div>
        <div className="product-info">
          <ProductOptions
            product={product}
            buttonText={store.buttonText?.trim() || "Ver na loja on-line"}
          />
          {paragraphs(product.description).map((text) => (
            <p key={text}>{text}</p>
          ))}
          {shipping.length > 0 && (
            <div className="shipping">
              <h2>Entregas e trocas</h2>
              {shipping.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
