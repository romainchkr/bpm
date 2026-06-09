/**
 * Theme de l'application BPM.
 * Source unique de vérité : couleurs, couleurs de catégories, espacements, rayons,
 * typographie. Pour changer le look de l'app (couleur d'accent, bordures, rayon des
 * cartes, palette des sports…), il suffit de modifier ce fichier — tout est réutilisé.
 */

export const Colors = {
  background: "#101010",
  /** Fond des cartes du feed. */
  card: "#1A1A1A",
  /** Fond des tuiles-icônes (prompts) et petites surfaces. */
  surface: "#2B2B2B",
  /** Fond de la tab bar. */
  tabBar: "#0D0D0D",
  /** Cercles blancs (boutons like / pass). */
  white: "#FFFFFF",
  text: "#FFFFFF",
  /** Texte secondaire / labels atténués. */
  textSecondary: "#8A8A90",
  /** Vert d'accent (éclair, états actifs). */
  accent: "#2DE37E",
  /** Lime de marque pour les tracés décoratifs (heartbeat, swirl). */
  pulse: "#E1FF00",
  border: "#222226",
  /** Bordure claire fine autour des cartes. */
  cardBorder: "rgba(255,255,255,0.10)",
  /** Icône posée sur un cercle/tuile clair. */
  onLight: "#0A0A0C",
} as const;

export type ColorName = keyof typeof Colors;

/**
 * Palette des catégories de sport. Réutilisée à la fois par la tuile d'icône
 * et par la pill de fréquence. La clé correspond au champ `key` du mock data.
 */
export const CategoryColors = {
  hiking: "#CDEE00", // lime
  running: "#35C6F4", // cyan
  yoga: "#25E08A", // vert
} as const;

export type CategoryKey = keyof typeof CategoryColors;

/** Échelle d'espacement (multiples de 4). */
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  tile: 10,
  lg: 20,
  card: 28,
  full: 9999,
} as const;

/** Feedback d'interaction (press). Scale court, volontairement sans rebond. */
export const Motion = {
  /** Échelle cible au press des éléments cliquables. */
  pressScale: 0.96,
  /** Timing court du scale (pas de spring/bounce). */
  pressTiming: { duration: 80 },
  /**
   * Overlay d'action (like/pass) : fondu d'entrée + maintien court + fondu de sortie.
   * Le seul réglage à toucher pour ajuster la durée ressentie est `hold`.
   */
  overlay: { fadeIn: 260, hold: 1200, fadeOut: 380 },
  /** Wobble de l'éclair du header : rotation gauche/droite rapide (amplitude en °, durée d'un aller). */
  flashShake: { amplitude: 18, step: 50 },
} as const;

/** Variantes typographiques utilisées par le composant <Text>. */
export const Typography = {
  display: { fontSize: 32, fontWeight: "800" as const, lineHeight: 36 },
  h1: { fontSize: 28, fontWeight: "700" as const, lineHeight: 34 },
  h2: { fontSize: 22, fontWeight: "700" as const, lineHeight: 28 },
  h3: { fontSize: 18, fontWeight: "600" as const, lineHeight: 24 },
  /** Label/sous-titre régulier (ex: question d'un prompt). */
  subtitle: { fontSize: 18, fontWeight: "400" as const, lineHeight: 24 },
  bodyLg: { fontSize: 16, fontWeight: "400" as const, lineHeight: 22 },
  body: { fontSize: 15, fontWeight: "400" as const, lineHeight: 22 },
  bodySm: { fontSize: 13, fontWeight: "400" as const, lineHeight: 18 },
  button: { fontSize: 16, fontWeight: "600" as const, lineHeight: 20 },
  /** Petit libellé semi-gras (ex: titre d'une ligne de réglage). */
  label: { fontSize: 14, fontWeight: "600" as const, lineHeight: 18 },
  /** Texte des chips/pills (ex: fréquence "1-2/week"). */
  tag: { fontSize: 14, fontWeight: "800" as const, lineHeight: 18 },
  caption: { fontSize: 12, fontWeight: "500" as const, lineHeight: 16 },
} as const;

export type TextVariant = keyof typeof Typography;
