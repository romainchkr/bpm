import { QueryClient } from "@tanstack/react-query";

/**
 * Instance partagée de React Query.
 * On centralise les options par défaut ici pour tout le state serveur (et mock).
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 min : on évite les refetch inutiles
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
