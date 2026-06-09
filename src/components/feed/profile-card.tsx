import { type ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { IconButton } from "@/components/ui/icon-button";
import { Colors, Radius, Spacing } from "@/constants/theme";

interface ProfileCardProps {
  children: ReactNode;
  /** Affiche le bouton cœur (like) flottant en bas à droite. */
  likeable?: boolean;
  onLike?: () => void;
  /** Index du bloc dans le feed → décalage de l'animation d'entrée (stagger). */
  index?: number;
}

/**
 * Carte du feed : conteneur arrondi sombre qui enveloppe n'importe quel bloc.
 *
 * Structure en 2 vues :
 * - `outer` porte la bordure + le glow + le fond (un même View ne peut pas cumuler ombre et
 *   overflow:hidden sur iOS).
 * - `inner` clippe le contenu (photos) avec un rayon réduit de l'épaisseur de bordure, pour que
 *   l'image affleure le bord *intérieur* du trait (sinon elle déborde par-dessus aux coins).
 */
export function ProfileCard({ children, likeable, onLike, index = 0 }: ProfileCardProps) {
  return (
    <Animated.View
      entering={FadeInDown.delay(index * 80).duration(450)}
      style={styles.outer}
    >
      <View style={styles.inner}>{children}</View>
      {likeable && (
        <View style={styles.like} pointerEvents="box-none">
          <IconButton icon="heart-outline" size={52} onPress={onLike} accessibilityLabel="Like" />
        </View>
      )}
    </Animated.View>
  );
}

const BORDER_WIDTH = 1;

const styles = StyleSheet.create({
  outer: {
    backgroundColor: Colors.card,
    borderRadius: Radius.card,
    borderCurve: "continuous",
    borderWidth: BORDER_WIDTH,
    borderColor: Colors.cardBorder,
    shadowColor: "#FFFFFF",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  inner: {
    borderRadius: Radius.card - BORDER_WIDTH,
    borderCurve: "continuous",
    overflow: "hidden",
  },
  like: {
    position: "absolute",
    right: Spacing.md,
    bottom: Spacing.md,
  },
});
