import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

import { PressableScale } from "@/components/ui/pressable-scale";
import { Text } from "@/components/ui/text";
import { Colors, Radius, Spacing } from "@/constants/theme";

interface PreferencesHeaderProps {
  onClose: () => void;
}

/**
 * En-tête de la modal Preferences : gros titre à gauche + bouton de fermeture
 * (carré arrondi sombre, distinct de l'IconButton circulaire blanc des cartes).
 */
export function PreferencesHeader({ onClose }: PreferencesHeaderProps) {
  return (
    <View style={styles.header}>
      <Text variant="display">Preferences</Text>

      <PressableScale style={styles.close} onPress={onClose} accessibilityLabel="Close">
        <Ionicons name="close" size={20} color={Colors.text} />
      </PressableScale>
    </View>
  );
}

const CLOSE_SIZE = 36;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.sm,
  },
  close: {
    width: CLOSE_SIZE,
    height: CLOSE_SIZE,
    borderRadius: Radius.md,
    borderCurve: "continuous",
    backgroundColor: Colors.card,
    borderWidth: 0.5,
    borderColor: Colors.cardBorder,
    alignItems: "center",
    justifyContent: "center",
  },
});
