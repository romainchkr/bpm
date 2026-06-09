import { StyleSheet, View } from "react-native";

import { SwirlGraphic } from "@/components/icons";
import { Text } from "@/components/ui/text";
import { Colors, Spacing } from "@/constants/theme";
import type { Stat } from "@/types/profile";

interface StatsBlockProps {
  items: Stat[];
  tagline?: { title: string; subtitle: string };
}

/**
 * Bloc stats : rangée de valeurs (valeur en gros + label) séparées par un trait vertical,
 * accroche optionnelle dessous, sur fond "swirl" (placé à droite).
 */
export function StatsBlock({ items, tagline }: StatsBlockProps) {
  return (
    <View style={styles.container}>
      <View style={styles.graphic} pointerEvents="none">
        <SwirlGraphic />
      </View>

      <View style={styles.row}>
        {items.map((item, index) => (
          <View
            key={item.label}
            style={[styles.item, index > 0 && styles.itemDivider]}
          >
            <Text variant="display">{item.value}</Text>
            <Text variant="bodySm" color={Colors.textSecondary}>
              {item.label}
            </Text>
          </View>
        ))}
      </View>

      {tagline && (
        <View style={styles.tagline}>
          <Text variant="h2">{tagline.title}</Text>
          <Text variant="bodyLg" color={Colors.textSecondary}>
            {tagline.subtitle}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  graphic: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "flex-end",
  },
  row: {
    flexDirection: "row",
  },
  item: {
    paddingRight: Spacing.lg,
  },
  itemDivider: {
    paddingLeft: Spacing.lg,
    borderLeftWidth: 1,
    borderLeftColor: Colors.border,
  },
  tagline: {
    gap: Spacing.xs,
  },
});
