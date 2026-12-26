import { queryOptions } from "@tanstack/react-query";
import { BRAND_QUERY } from "@/lib/queries";
import { sanityClient } from "@/lib/sanity";
import type { BrandSettings } from "@/lib/brand";

// Busca a Identidade Visual. Se falhar, o site continua com as cores padrão.
export const brandQueryOptions = queryOptions({
  queryKey: ["brandSettings"],
  queryFn: async () => {
    try {
      const data = await sanityClient.fetch<BrandSettings | null>(
        BRAND_QUERY,
        {},
        { timeout: 10_000 },
      );
      return { data, error: false };
    } catch (error) {
      console.error(error);
      return { data: null, error: true };
    }
  },
  staleTime: 60_000,
});
