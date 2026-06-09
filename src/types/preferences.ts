import type { Href } from "expo-router";

/**
 * Modèle des réglages de l'écran « Preferences » (modal de filtres).
 * Comme le feed, l'écran est piloté par les données : on ajoute/réordonne une
 * ligne ou une section en touchant `lib/preferences-data.ts`, pas l'UI.
 */

export interface PreferenceItem {
  /** Libellé du réglage (ex. "I'm interested in"). */
  title: string;
  /** Valeur courante affichée sous le titre (ex. "Women", "18-60+"). */
  value: string;
  /** Réglage verrouillé : affiche un cadenas au lieu du chevron, non cliquable. */
  locked?: boolean;
  /** Route ouverte au tap (ex. la sheet "/interested-in"). Sans route → non navigable. */
  route?: Href;
}

export interface PreferenceSection {
  /** Titre de section optionnel (ex. "Advanced preferences"). */
  title?: string;
  items: PreferenceItem[];
}
