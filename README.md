# BPM — Test technique feed

Salut Clément 👋

Voici le test autour du feed bpm. Le feed est réalisé **100% en front avec des
données en dur**, et l'app est directement exécutable dans **Expo Go** (pas de dev build).

## Remarques

- **Expo Go uniquement** : pour que tu puisses tester en scannant le QR code sans build
  natif, je me suis volontairement limité aux libs incluses dans Expo Go SDK 54 — pas de
  NativeWind ni de bottom-sheet par exemple. Le styling est en `StyleSheet` avec un theme
  centralisé.
- **Feed piloté par les données** : chaque profil est un tableau de blocs typés
  (photo, activité, prompt, stats…) rendus dynamiquement. Ajouter/réordonner du contenu =
  modifier les données, pas l'UI.
- **Animations** : l'animation de **pass** est faite d'après l'app. Pour le **like**, mon
  compte étant bloqué sur bpm je n'ai pas pu y accéder, donc j'ai dupliqué celle de pass
  (sans la modal intermédiaire, comme demandé).
- **Filtres** : écran Preferences en modal, avec l'UI fonctionnelle (non branchée à la
  logique, comme convenu).
- **Bonus** : React Query est utilisé même pour le mock (mêmes états loading/error/success),
  pour pouvoir brancher un vrai backend plus tard sans toucher à l'UI.

## Installation & lancement

1. **Installer Expo Go** sur ton téléphone :
   [iOS (App Store)](https://apps.apple.com/app/expo-go/id982107779) ·
   [Android (Play Store)](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Démarrer le serveur** :
   ```bash
   npx expo start
   ```

4. **Scanner le QR code** affiché dans le terminal :
   - iOS → avec l'app **Appareil photo**
   - Android → avec le scanner intégré à **Expo Go**

L'app s'ouvre alors dans Expo Go. (Simulateur iOS : `npm run ios` · émulateur Android : `npm run android`.)

---

Doc technique plus détaillée (architecture, conventions) dans `CLAUDE.md`.
Dispo sur WhatsApp si tu as des questions !
