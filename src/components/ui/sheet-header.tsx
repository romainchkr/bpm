import { StyleSheet, View } from "react-native";

import { CloseButton } from "@/components/ui/close-button";
import { Text } from "@/components/ui/text";
import { Colors, Spacing } from "@/constants/theme";

interface SheetHeaderProps {
  title: string;
  /** Sous-titre optionnel sous le titre (ex: "Choose who you want to meet"). */
  subtitle?: string;
  onClose: () => void;
}

/**
 * En-tête réutilisable de modal / form sheet : titre (+ sous-titre optionnel) à
 * gauche, bouton de fermeture à droite.
 */
export function SheetHeader({ title, subtitle, onClose }: SheetHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.texts}>
        <Text variant="display">{title}</Text>
        {!!subtitle && (
          <Text variant="body" color={Colors.textSecondary}>
            {subtitle}
          </Text>
        )}
      </View>

      <CloseButton onPress={onClose} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  texts: {
    flex: 1,
    gap: Spacing.xs,
  },
});
