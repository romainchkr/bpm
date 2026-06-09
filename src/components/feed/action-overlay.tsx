import { Ionicons } from "@expo/vector-icons";
import { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { Colors, Motion } from "@/constants/theme";

export type ActionType = "like" | "pass";

interface ActionOverlayProps {
  /** Action en cours d'animation (le composant n'est monté que si non-null). */
  action: ActionType;
  /**
   * Passe à `true` une fois le profil suivant échangé sous l'overlay opaque.
   * Déclenche alors le fondu de sortie (qui révèle le nouveau profil sans flicker).
   */
  revealed: boolean;
  /** Fin du maintien (overlay opaque) → l'écran bascule sur le profil suivant. */
  onHoldEnd: () => void;
  /** Fin du fondu de sortie → l'écran remet l'action à null (démonte l'overlay). */
  onDone: () => void;
}

const ICON = {
  like: { name: "heart" as const, color: Colors.accent },
  pass: { name: "close" as const, color: Colors.white },
};

const ICON_SIZE = 96;

/**
 * Overlay plein écran joué après un like/pass : fondu sombre + icône (cœur/croix) qui scale
 * de 0 → 1, maintien court, puis fondu de sortie révélant le profil suivant.
 *
 * Découpé en 2 phases pour éviter tout flicker :
 * 1. Entrée + maintien (auto) → à la fin, `onHoldEnd` : l'écran échange le profil PENDANT que
 *    l'overlay est encore opaque (le nouveau profil se monte donc masqué).
 * 2. Sortie : déclenchée par `revealed`, une fois le swap committé → le fondu révèle le nouveau
 *    profil (dont les blocs jouent leur FadeInDown en même temps).
 */
export function ActionOverlay({
  action,
  revealed,
  onHoldEnd,
  onDone,
}: ActionOverlayProps) {
  const opacity = useSharedValue(0);
  const iconScale = useSharedValue(0);

  // Phase 1 — entrée + maintien (au montage). L'opacité reste à 1 à la fin du maintien.
  useEffect(() => {
    const { fadeIn, hold } = Motion.overlay;

    iconScale.set(
      withTiming(1, {
        duration: fadeIn,
        easing: Easing.out(Easing.cubic),
      }),
    );

    opacity.set(
      withSequence(
        withTiming(1, { duration: fadeIn }),
        withDelay(
          hold,
          withTiming(1, { duration: 0 }, (finished) => {
            if (finished) runOnJS(onHoldEnd)();
          }),
        ),
      ),
    );
    // Joué une seule fois, au montage de l'overlay (un montage par action).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Phase 2 — sortie, une fois le nouveau profil échangé sous l'overlay opaque.
  useEffect(() => {
    if (!revealed) return;
    opacity.set(
      withTiming(0, { duration: Motion.overlay.fadeOut }, (finished) => {
        if (finished) runOnJS(onDone)();
      }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed]);

  const containerStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }));
  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.get() }],
  }));

  const icon = ICON[action];

  return (
    <Animated.View style={[styles.overlay, containerStyle]}>
      <Animated.View style={iconStyle}>
        <Ionicons name={icon.name} size={ICON_SIZE} color={icon.color} />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
});
