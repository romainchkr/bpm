import { Ionicons } from "@expo/vector-icons";
import { StyleSheet } from "react-native";

import { PressableScale } from "@/components/ui/pressable-scale";
import { Colors, Radius } from "@/constants/theme";

interface CloseButtonProps {
  onPress: () => void;
}

/**
 * Bouton de fermeture réutilisable (carré arrondi sombre + croix).
 * Même style de carte que les blocs du feed ; distinct de l'IconButton circulaire.
 * Utilisé par les en-têtes de modal / sheet (Preferences, sheets de select).
 */
export function CloseButton({ onPress }: CloseButtonProps) {
  return (
    <PressableScale style={styles.button} onPress={onPress} accessibilityLabel="Close">
      <Ionicons name="close" size={20} color={Colors.text} />
    </PressableScale>
  );
}

const SIZE = 36;

const styles = StyleSheet.create({
  button: {
    width: SIZE,
    height: SIZE,
    borderRadius: Radius.md,
    borderCurve: "continuous",
    backgroundColor: Colors.card,
    borderWidth: 0.5,
    borderColor: Colors.cardBorder,
    alignItems: "center",
    justifyContent: "center",
  },
});
