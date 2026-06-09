import { Text as RNText, type TextProps as RNTextProps } from "react-native";

import { Colors, Typography, type TextVariant } from "@/constants/theme";

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: string;
}

/**
 * Composant Text du design system.
 * Applique une variante typographique du theme + la couleur de texte par défaut.
 *
 * @example <Text variant="h1">Titre</Text>
 */
export function Text({
  variant = "body",
  color = Colors.text,
  style,
  ...props
}: TextProps) {
  return <RNText style={[Typography[variant], { color }, style]} {...props} />;
}
