import type { PreferenceSection } from "@/types/preferences";

/**
 * Mock statique des réglages affichés dans l'écran « Preferences ».
 * Réglages d'UI locaux (pas une ressource asynchrone) → pas de React Query ici,
 * mais on garde le pattern data-driven : l'écran se contente de mapper ce tableau.
 */
export const preferenceSections: PreferenceSection[] = [
  {
    items: [
      { title: "I'm interested in", value: "Women", route: "/interested-in" },
      { title: "Age range", value: "18-60+" },
    ],
  },
  {
    title: "Advanced preferences",
    items: [
      { title: "Preferred distance", value: "Open to all", locked: true },
      { title: "Sports wanted", value: "Open to all", locked: true },
      { title: "Training frequency", value: "Open to all", locked: true },
      { title: "Dating intention", value: "Open to all", locked: true },
    ],
  },
];

/** Options du select « I'm interested in » (sheet). */
export const interestedInOptions = ["Men", "Women", "Both"] as const;

export type InterestedIn = (typeof interestedInOptions)[number];
