// PRODUTO ABERTO: janela escura por cima da loja, com fotos, preço e o link de compra.
// Cada produto tem endereço próprio: dá para mandar o link, e o "voltar" do celular fecha.
import { createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { useLayoutEffect, useRef, useState } from "react";
import { ProductOptions } from "@/components/ProductOptions";
import { Thumbs } from "@/components/Thumbs";
import { SITE_NAME } from "@/config/site";
import { paragraphs } from "@/hooks/useAbout";
import { workPhotos } from "@/hooks/useAlbums";
import { storeQueryOptions, useStore } from "@/hooks/useStore";
import { fullPhotoSrcSet, fullPhotoUrl } from "@/lib/image";

export const Route = createFileRoute("/loja/$slug")({
  loader: async ({ context, params }) => {
    const { data, error } = await context.queryClient.ensureQueryData(storeQueryOptions);
    if (error) throw new Error("Sem conexão com o painel"); // "tente de novo", e não "não existe"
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
  }),
  component: ProductViewer,
});

function ProductViewer() {
  const { slug } = Route.useParams();
  const navigate = Route.useNavigate();
  const router = useRouter();
  const store = useStore();
  const dialog = useRef<HTMLDialogElement>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const product = store?.products.find((item) => item.slug === slug);

  // "Layout": fecha antes de sair da tela, e o teclado volta para o produto de onde saiu.
  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    element?.focus(); // o teclado começa na janela, sem contorno em volta do X
    return () => element?.close();
  }, []);

  if (!store || !product) return null;

  const close = () => {
    // Aberto por aqui: volta um passo. Aberto por um link direto: segue para a loja.
    if (router.history.canGoBack()) router.history.back();
    else void navigate({ to: "/loja", replace: true, resetScroll: false });
  };

  const photos = workPhotos(product);
  const photo = photos[photoIndex] ?? product.photo;
  const shipping = paragraphs(store.shippingInfo);

  return (
    <dialog
      ref={dialog}
      className="product-viewer"
      tabIndex={-1}
      aria-labelledby="produto"
      onCancel={(event) => {
        event.preventDefault(); // Esc: quem fecha é o endereço da página
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close(); // toque fora do produto
      }}
    >
      <div className="product-bar">
        <button type="button" className="viewer-close" aria-label="Fechar" onClick={close}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 4l16 16M20 4L4 20" />
          </svg>
        </button>
      </div>
      <div className="product-view">
        <div className="product-photos">
          <img
            key={photo.asset?._ref}
            src={fullPhotoUrl(photo, 1080)}
            srcSet={fullPhotoSrcSet(photo)}
            sizes="(max-width: 760px) 100vw, 50vw"
            alt={photo.alt ?? product.title}
          />
          <Thumbs photos={photos} current={photo} onSelect={setPhotoIndex} />
        </div>
        <div className="product-info">
          <h2 id="produto" className="product-title">
            {product.title}
          </h2>
          <ProductOptions
            product={product}
            buttonText={store.buttonText?.trim() || "Ver na loja on-line"}
          />
          {paragraphs(product.description).map((text) => (
            <p key={text}>{text}</p>
          ))}
          {shipping.length > 0 && (
            <div className="shipping">
              <h3>Entregas e trocas</h3>
              {shipping.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
