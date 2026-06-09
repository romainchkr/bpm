import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

import { PressableScale } from "@/components/ui/pressable-scale";
import { Text } from "@/components/ui/text";
import { Colors, Radius, Spacing } from "@/constants/theme";
import type { PreferenceItem } from "@/types/preferences";

interface PreferenceRowProps extends PreferenceItem {
  onPress?: () => void;
}

/**
 * Ligne de réglage réutilisable : carte sombre avec titre + valeur à gauche,
 * et un chevron (cliquable) ou un cadenas (verrouillé) à droite.
 */
export function PreferenceRow({ title, value, locked, onPress }: PreferenceRowProps) {
  return (
    <PressableScale
      style={[styles.row, locked && styles.locked]}
      onPress={locked ? undefined : onPress}
      disabled={locked}
      accessibilityLabel={title}
    >
      <View style={styles.texts}>
        <Text variant="label">{title}</Text>
        <Text variant="bodySm" color={Colors.textSecondary}>
          {value}
        </Text>
      </View>

      <Ionicons
        name={locked ? "lock-closed" : "chevron-forward"}
        size={20}
        color={Colors.textSecondary}
      />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderCurve: "continuous",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  locked: {
    opacity: 0.6,
  },
  texts: {
    flex: 1,
    gap: Spacing.xs / 2,
  },
});
