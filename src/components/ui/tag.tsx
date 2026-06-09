import { StyleSheet, View } from "react-native";

import { Text } from "@/components/ui/text";
import { Colors, Radius, Spacing } from "@/constants/theme";

interface TagProps {
  label: string;
  /** Couleur de fond (vient en général de CategoryColors). */
  color: string;
  textColor?: string;
}

/** Pill colorée réutilisable (ex: fréquence "1-2/week"). */
export function Tag({ label, color, textColor = Colors.onLight }: TagProps) {
  return (
    <View style={[styles.tag, { backgroundColor: color }]}>
      <Text variant="tag" color={textColor}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.sm,
  },
});
