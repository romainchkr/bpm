import { useQuery } from "@tanstack/react-query";

import { fetchProfiles } from "@/lib/mock-data";

/** Query keys centralisées pour l'entité profil. */
export const profileKeys = {
  list: () => ["profiles", "list"] as const,
};

/**
 * Hook de récupération de la liste des profils du feed.
 * On passe par React Query même pour du mock : mêmes états (data/isLoading/error),
 * cache, et migration vers un vrai backend sans toucher à l'UI. Les profils sont chargés
 * en une fois ; le feed boucle ensuite en mémoire sur un index.
 */
export function useProfiles() {
  return useQuery({
    queryKey: profileKeys.list(),
    queryFn: fetchProfiles,
  });
}

/**
 * Profil unique du feed, **sélectionné dans le cache de la liste** (même query, aucun fetch
 * supplémentaire). Permet à un composant de lire un profil par id sans prop drilling de la data.
 */
export function useProfile(id: string) {
  return useQuery({
    queryKey: profileKeys.list(),
    queryFn: fetchProfiles,
    select: (list) => list.find((p) => p.id === id),
  });
}
