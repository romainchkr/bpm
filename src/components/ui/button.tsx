import {
  ActivityIndicator,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { PressableScale } from "@/components/ui/pressable-scale";
import { Text } from "@/components/ui/text";
import { Colors, Radius, Spacing, type TextVariant } from "@/constants/theme";

type Variant = "primary" | "white" | "outline" | "ghost" | "subtle";
type Size = "sm" | "md";

interface ButtonProps extends Omit<PressableProps, "style"> {
  title: string;
  variant?: Variant;
  size?: Size;
  /** Étire le bouton sur toute la largeur disponible (sinon il épouse son contenu). */
  fullWidth?: boolean;
  /** Coins entièrement arrondis (pill) au lieu du rayon de carte par défaut. */
  pill?: boolean;
  loading?: boolean;
  /** Override de la typo du label (sinon dérivée de `size`). */
  textVariant?: TextVariant;
  style?: StyleProp<ViewStyle>;
}

const LABEL_COLOR: Record<Variant, string> = {
  primary: Colors.onLight,
  white: Colors.onLight,
  outline: Colors.accent,
  ghost: Colors.accent,
  subtle: Colors.textSecondary,
};

/**
 * Bouton réutilisable du design system (label texte).
 * S'appuie sur PressableScale : scale court au press + retour haptique léger.
 */
export function Button({
  title,
  variant = "primary",
  size = "md",
  fullWidth = false,
  pill = false,
  loading = false,
  textVariant,
  disabled,
  onPress,
  style,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const labelColor = LABEL_COLOR[variant];
  const labelVariant = textVariant ?? (size === "sm" ? "bodySm" : "button");

  return (
    <PressableScale
      accessibilityRole="button"
      disabled={isDisabled}
      onPress={onPress}
      style={[
        styles.base,
        styles[size],
        styles[variant],
        { borderRadius: pill ? Radius.full : Radius.md },
        fullWidth && styles.fullWidth,
        isDisabled && styles.dimmed,
        style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={labelColor} />
      ) : (
        <Text variant={labelVariant} color={labelColor}>
          {title}
        </Text>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
  },
  fullWidth: {
    alignSelf: "stretch",
  },
  md: {
    height: 52,
    paddingHorizontal: Spacing.lg,
  },
  sm: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
  primary: {
    backgroundColor: Colors.accent,
  },
  white: {
    backgroundColor: Colors.white,
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: Colors.accent,
  },
  ghost: {
    backgroundColor: "transparent",
  },
  subtle: {
    backgroundColor: Colors.surface,
  },
  dimmed: {
    opacity: 0.6,
  },
});
