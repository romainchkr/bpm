import { StyleSheet, View } from "react-native";

import { PressableScale } from "@/components/ui/pressable-scale";
import { Text } from "@/components/ui/text";
import { Colors, Radius, Spacing } from "@/constants/theme";

interface SelectOptionProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

/**
 * Option d'un select (style « radio card ») : carte avec libellé à gauche et un
 * bouton radio à droite. Sélectionnée → bordure + radio lime ; sinon anneau vide.
 */
export function SelectOption({ label, selected, onPress }: SelectOptionProps) {
  return (
    <PressableScale
      scaleTo={1}
      style={[styles.card, selected && styles.cardSelected]}
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
    >
      <Text variant="label">{label}</Text>

      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected && <View style={styles.radioDot} />}
      </View>
    </PressableScale>
  );
}

const RADIO_SIZE = 22;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderCurve: "continuous",
    borderWidth: 1.5,
    borderColor: Colors.cardBorder,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  cardSelected: {
    borderColor: Colors.pulse,
  },
  radio: {
    width: RADIO_SIZE,
    height: RADIO_SIZE,
    borderRadius: Radius.full,
    borderWidth: 2,
    borderColor: Colors.textSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: {
    borderColor: Colors.pulse,
  },
  radioDot: {
    width: RADIO_SIZE / 2,
    height: RADIO_SIZE / 2,
    borderRadius: Radius.full,
    backgroundColor: Colors.pulse,
  },
});
