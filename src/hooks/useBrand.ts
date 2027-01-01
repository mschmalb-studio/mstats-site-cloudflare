import { panelQueryOptions } from "@/lib/panel";
import { BRAND_QUERY } from "@/lib/queries";
import type { BrandSettings } from "@/lib/brand";

// Busca a Identidade Visual. Se falhar, o site continua com as cores padrão.
export const brandQueryOptions = panelQueryOptions<BrandSettings>("brandSettings", BRAND_QUERY);
