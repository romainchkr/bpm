@AGENTS.md

# BPM — Documentation Technique

## Contexte du Projet

**BPM** est un **test technique** : reproduire fidèlement une interface dans une app Expo.
L'interface est le **feed d'une app de dating** — un profil (« Margaux, 28 ») présenté sous
forme de **cartes empilées de types différents** dans une `ScrollView`, avec une tab bar en bas.

### Contrainte forte
L'app doit tourner dans **Expo Go** (scan du QR code), **sans dev build**. On n'ajoute donc
que des librairies incluses dans Expo Go, et on style en `StyleSheet` (pas de NativeWind).

---

## Stack Technique

| Catégorie      | Technologies                                  |
| -------------- | --------------------------------------------- |
| Framework      | Expo SDK 54, React Native 0.81, React 19.1    |
| Navigation     | Expo Router v6 (typed routes), Tabs JS        |
| Data Fetching  | React Query v5 (TanStack)                     |
| Animations     | React Native Reanimated v4                    |
| Icônes         | @expo/vector-icons (Ionicons, MaterialCommunityIcons) |
| Graphismes     | react-native-svg (courbe pulse)               |
| Haptique       | expo-haptics                                  |
| Styling        | `StyleSheet` (theme centralisé)               |
| Langage        | TypeScript (strict)                           |

---

## Architecture des Dossiers

```
src/
├── app/                     # Expo Router — écrans & navigation UNIQUEMENT
│   ├── _layout.tsx          # Providers (QueryClient, GestureHandler, SafeArea) + Stack
│   ├── (tabs)/
│   │   ├── _layout.tsx      # Tab bar JS stylée (Home/Likes/Matches/Profile)
│   │   ├── index.tsx        # Feed (écran Home)
│   │   └── likes.tsx · matches.tsx · profile.tsx   # placeholders
│   └── preferences.tsx      # Modal Preferences (presentation: "modal")
├── api/                     # Hooks React Query (un par entité)
│   └── use-profile.ts
├── components/
│   ├── ui/                  # Design system générique (+ barrel index.ts)
│   │   ├── text.tsx · button.tsx · icon-button.tsx · tag.tsx · pressable-scale.tsx
│   ├── feed/                # Composants spécifiques au feed
│   │   ├── feed-header.tsx · feed-footer.tsx · profile-card.tsx · block-renderer.tsx
│   │   ├── photo-block.tsx · activity-block.tsx · prompt-block.tsx · stats-block.tsx
│   │   └── action-overlay.tsx
│   ├── icons/               # Tracés SVG décoratifs (heartbeat, swirl) + barrel
│   ├── preferences/         # Composants de la modal Preferences + barrel
│   └── placeholder-screen.tsx
├── constants/
│   └── theme.ts             # Colors, CategoryColors, Spacing, Radius, Typography, Motion
├── hooks/                   # Hooks custom réutilisables
├── lib/                     # Configs & sources de données
│   ├── query-client.ts · mock-data.ts · preferences-data.ts
└── types/
    └── profile.ts · preferences.ts
```

Alias d'import : `@/*` → `src/*` (ex: `import { Text } from "@/components/ui"`).

---

## Feed piloté par les données

Le feed n'est pas codé en dur : c'est un tableau de **blocs typés** rendus dynamiquement.
Ajouter/réordonner du contenu = modifier les données, pas l'UI.

```ts
// src/types/profile.ts — union discriminée par `type`
type ProfileBlock =
  | { type: "photo"; uri: string }
  | { type: "activity"; title: string; sports: Sport[] }
  | { type: "prompt"; question: string; answer: string }
  | { type: "stats"; title: string; items: Stat[] };
```

```tsx
// L'écran mappe les blocs ; BlockRenderer aiguille chaque type vers son composant.
profile.blocks.map((block, i) => (
  <ProfileCard key={i} index={i} likeable>
    <BlockRenderer block={block} />
  </ProfileCard>
));
```

**Ajouter un type de bloc** : étendre l'union dans `types/profile.ts`, créer
`components/feed/<type>-block.tsx`, ajouter un `case` dans `block-renderer.tsx`.

---

## Theme (couleurs / bordures / rayons centralisés)

Tout ce qui est ajustable vit dans `@/constants/theme` — **aucune** valeur en dur dans les
composants. Pour changer le look (couleur d'accent, rayon des cartes, palette des sports…),
on modifie ce seul fichier.

```tsx
import { Colors, CategoryColors, Radius, Spacing } from "@/constants/theme";

Colors.background / card / surface / white / text / textSecondary / accent / border / onLight
CategoryColors.hiking / running / yoga   // réutilisé par la tuile ET la pill du sport
Radius.card / tile / full · Spacing.xs…xxl
```

Ex : changer `CategoryColors.running` recolore automatiquement la tuile d'icône **et** la pill
« 1-2/week » du sport correspondant.

---

## Design System

### Text
```tsx
<Text variant="display">Margaux</Text>   // display, h1, h2, h3, body, bodySm, button, caption
<Text variant="body" color={Colors.textSecondary}>Sous-texte</Text>
```

### Button
```tsx
import { Button } from "@/components/ui/button";
// Bouton à label texte ; s'appuie sur PressableScale (scale + haptique).
<Button title="Add a photo" variant="primary" pill />            // CTA accent arrondi
<Button title="Block & Report" variant="subtle" size="sm" pill /> // action discrète
<Button title="Save" fullWidth loading={isSaving} />              // pleine largeur + spinner
```
- `variant`: `primary` (fond accent) · `outline` · `ghost` · `subtle` (fond surface, texte atténué).
- `size`: `md` (défaut, hauteur 52) · `sm`. `fullWidth` étire ; sinon le bouton épouse son contenu.
- `pill`: coins entièrement arrondis (`Radius.full`) au lieu de `Radius.md`. `loading` affiche un spinner.

### IconButton
```tsx
import { IconButton } from "@/components/ui";
// Cercle plein + icône Ionicons ; scale animé (Reanimated) + haptique au press.
<IconButton icon="heart-outline" size={52} onPress={...} />   // like sur les cartes
<IconButton icon="close" size={64} />                          // pass flottant
```

### Tag
```tsx
import { Tag } from "@/components/ui";
<Tag label="1-2/week" color={CategoryColors.yoga} />   // pill colorée réutilisable
```

### Ajouter un composant
Réutilisable → `components/ui/<name>.tsx` (+ export dans `components/ui/index.ts`).
Spécifique à une feature → `components/<feature>/<name>.tsx`.

---

## Data Fetching (React Query)

On utilise React Query **même pour du mock data** : mêmes états (`data`/`isLoading`/`error`),
cache, et migration vers un vrai backend sans toucher à l'UI (seul `lib/mock-data.ts` change).

```tsx
// src/api/use-profile.ts
export const profileKeys = { detail: (id: string) => ["profiles", id] as const };

export function useProfile(id: string) {
  return useQuery({ queryKey: profileKeys.detail(id), queryFn: fetchProfile });
}
```

- Un hook par entité dans `src/api/`.
- Query keys centralisées par entité (`<entity>Keys`).
- Le `QueryClient` est configuré une fois dans `lib/query-client.ts` et fourni via le layout.

---

## Navigation (Expo Router)

`Stack` racine (`app/_layout.tsx`) → groupe **`(tabs)`**.

La tab bar utilise le composant **`Tabs` d'expo-router** = la tab bar **JS (React Navigation)**,
entièrement stylable. On n'utilise **pas** `NativeTabs` (UITabBar natif iOS) : on veut le contrôle
total du rendu (couleurs theme, icônes, labels). Styling via `screenOptions` dans `(tabs)/_layout.tsx`.

---

## Animations (Reanimated)

```tsx
import Animated, { FadeInDown } from "react-native-reanimated";

// Entrée des cartes, décalée (stagger)
<Animated.View entering={FadeInDown.delay(index * 80).duration(450)} />
```

Press animé : `useSharedValue` + `useAnimatedStyle` + `withTiming` dans `PressableScale`
(base commune de `Button` / `IconButton`).

⚠️ **React Compiler activé** (`app.json` → `experiments.reactCompiler`). Sur les shared values
Reanimated, lire/écrire via **`.get()` / `.set()`**, jamais `.value` (que le compiler ne suit pas) :
```tsx
scale.set(withTiming(0.96)); // ✅   et   transform: [{ scale: scale.get() }]
```

---

## Bonnes Pratiques

1. **Composants** — un par fichier ; réutilisables dans `components/ui/`, spécifiques dans
   `components/<feature>/`.
2. **Styling** — `StyleSheet.create`, valeurs issues du `theme` (jamais de magic numbers).
   Pas de NativeWind (compat Expo Go).
3. **Data** — React Query pour tout le state asynchrone (même mock). useState pour l'UI locale.
   Contenu de feed = données typées + renderer, pas d'UI codée en dur.
4. **Navigation** — seuls les écrans/layouts dans `src/app/` ; tab bar JS stylée (pas native).
5. **Animations** — Reanimated, privilégier les helpers `entering`/`exiting` ; shared values
   en `.get()/.set()` (React Compiler).
6. **Rendu conditionnel** — pas de `{maString && …}` (une string vide `""` est falsy mais
   rendable → crash hors `<Text>`). Utiliser `{!!maString && …}` ou un ternaire. Les booléens
   et objets restent sûrs en `&&`.
7. **Expo Go** — vérifier la compat d'une lib sur la doc v54 avant de l'installer ; pas de dev build.
8. **TypeScript** — strict, pas de `any` implicite, alias `@/*`.

---

## Commandes

```bash
npx expo start        # démarre le serveur → scanner le QR dans Expo Go
npm run ios           # ouvre le simulateur iOS (Expo Go)
npm run android       # ouvre l'émulateur Android (Expo Go)
npm run lint          # ESLint (expo lint)
npx tsc --noEmit      # vérification des types
```

---

## Fichiers Clés

| Fichier                              | Description                                   |
| ------------------------------------ | --------------------------------------------- |
| `src/app/_layout.tsx`                | Providers racine + Stack                      |
| `src/app/(tabs)/_layout.tsx`         | Tab bar JS stylée                             |
| `src/app/(tabs)/index.tsx`           | Écran feed (Home)                             |
| `src/components/feed/`               | Header, carte, renderer et blocs du feed      |
| `src/components/ui/`                 | Design system (Text, Button, IconButton, Tag) |
| `src/constants/theme.ts`             | Couleurs, CategoryColors, rayons, typo        |
| `src/types/profile.ts`               | Modèle Profile + union ProfileBlock           |
| `src/api/use-profile.ts`             | Hook React Query du profil                    |
| `src/lib/mock-data.ts`               | Mock du profil (faux fetch)                   |
