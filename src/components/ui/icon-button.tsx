import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, type StyleProp, type ViewStyle } from "react-native";

import { PressableScale } from "@/components/ui/pressable-scale";
import { Colors } from "@/constants/theme";

interface IconButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  size?: number;
  background?: string;
  color?: string;
  /** Halo lumineux blanc autour du cercle (comme sur la maquette). */
  glow?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/**
 * Bouton circulaire réutilisable (cercle plein + icône).
 * S'appuie sur PressableScale : scale court au press + retour haptique léger.
 * Utilisé pour le cœur (like) sur les cartes et le X (pass) flottant.
 */
export function IconButton({
  icon,
  onPress,
  size = 56,
  background = Colors.white,
  color = Colors.onLight,
  glow = true,
  style,
  accessibilityLabel,
}: IconButtonProps) {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={[
        styles.button,
        glow && styles.glow,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: background,
        },
        style,
      ]}
    >
      <Ionicons name={icon} size={size * 0.45} color={color} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
  },
  glow: {
    shadowColor: "#FFFFFF",
    shadowOpacity: 0.22,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 0 },
    elevation: 4,
  },
});
