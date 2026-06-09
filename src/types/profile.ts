import type { CategoryKey } from "@/constants/theme";

/** Un sport pratiqué par l'utilisateur, affiché dans le bloc "activity". */
export interface Sport {
  key: CategoryKey; // référence une couleur dans CategoryColors
  label: string;
  frequency: string; // ex: "1-2/week"
}

/** Une statistique du bloc "stats" : une valeur mise en avant + son label. */
export interface Stat {
  value: string;
  label: string;
}

/**
 * Bloc du feed — union discriminée par `type`.
 * Ajouter un nouveau type de bloc = étendre cette union + un case dans BlockRenderer.
 */
export type ProfileBlock =
  | {
      type: "photo";
      uri: string;
      /** Photo verrouillée : on floute l'image et on affiche un CTA "Add a photo". */
      private?: boolean;
      unlockTitle?: string;
      unlockSubtitle?: string;
    }
  | { type: "activity"; sports: Sport[] }
  | { type: "prompt"; question: string; answer: string }
  | {
      type: "stats";
      items: Stat[];
      /** Accroche optionnelle sous les stats (ex: "Endurance" + sous-titre). */
      tagline?: { title: string; subtitle: string };
    };

/** Profil affiché dans le feed. */
export interface Profile {
  id: string;
  name: string;
  age: number;
  blocks: ProfileBlock[];
}
