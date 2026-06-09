# Règles pour les agents — BPM

## Expo a CHANGÉ

Lire les docs versionnées **avant** d'écrire du code :
https://docs.expo.dev/versions/v54.0.0/

Ne pas se fier à la mémoire pour les API Expo/React Native — vérifier la version exacte.

## Contraintes du projet

- **SDK 54** : l'app **Expo Go publique de l'App Store est sur SDK 54** ; un projet en 55/56 ne
  s'ouvre pas dans l'Expo Go public (versions supérieures = simulateur / `eas go` / TestFlight).
- **Cible : Expo Go uniquement.** Aucun dev build / prebuild. N'ajouter que des libs
  incluses dans Expo Go SDK 54. Vérifier la compat sur la doc avant d'installer.
- **Styling : `StyleSheet`** (pas de NativeWind — exigerait un build).
- **TypeScript strict** activé.
- Alias d'import : `@/*` → `src/*`, `@/assets/*` → `assets/*`.

## Conventions

- Composants dans des **fichiers séparés**, un composant par fichier.
- Réutilisable → `src/components/ui/`. Spécifique à une feature → `src/components/<feature>/`.
- Data (même mock) via **React Query** : un hook par entité dans `src/api/`.
- Animations via **Reanimated**. **React Compiler activé** → shared values en `.get()/.set()`,
  jamais `.value`.
- Rendu conditionnel : `{!!maString && …}` (jamais `{maString && …}` sur une string/nombre,
  falsy mais rendable → crash). Booléens et objets restent sûrs en `&&`.
- Boutons à label texte → composant `Button` (`components/ui/button.tsx`, variants
  `primary/outline/ghost/subtle`, `size`, `fullWidth`, `pill`). Boutons icône-only → `IconButton`.
- Pas de magic number *partagé* en dur : valeurs communes (couleurs, espacements, rayons,
  timings) dans `@/constants/theme`. Une constante locale lisible reste OK.
- Seuls les écrans/layouts vont dans `src/app/`. Le reste du code dans `src/`.
