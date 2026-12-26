import { QueryClient, dehydrate, hydrate } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
    // Os dados que o servidor buscou no Sanity seguem junto com a página,
    // e o navegador reaproveita sem buscar de novo.
    // (seguem como texto, o formato mais simples de transportar).
    dehydrate: () => ({ queryClientState: JSON.stringify(dehydrate(queryClient)) }),
    hydrate: (dehydrated) => {
      hydrate(queryClient, JSON.parse(dehydrated.queryClientState));
      // Se o servidor não conseguiu falar com o Sanity, o navegador tenta de novo
      // sozinho, em vez de mostrar a mensagem de erro que veio do servidor.
      const serverFailed = queryClient
        .getQueryCache()
        .getAll()
        .some((query) => {
          const data = query.state.data as { error?: unknown } | undefined;
          return !!data && typeof data === "object" && "error" in data && !!data.error;
        });
      if (serverFailed) void queryClient.invalidateQueries();
    },
  });

  return router;
};
