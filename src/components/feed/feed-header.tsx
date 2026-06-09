import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { useProfile } from "@/api/use-profile";
import { PressableScale } from "@/components/ui/pressable-scale";
import { Text } from "@/components/ui/text";
import { Colors, Motion, Spacing } from "@/constants/theme";

interface FeedHeaderProps {
  /** Profil courant : le nom/âge sont lus du cache React Query via cet id. */
  profileId: string;
}

/** En-tête du feed : nom + âge en gros, et 3 icônes d'action à droite. */
export function FeedHeader({ profileId }: FeedHeaderProps) {
  const router = useRouter();
  const { data: profile } = useProfile(profileId);

  // Wobble de l'éclair (rotation gauche/droite rapide, façon « on mixe ») à chaque changement de
  // profil (et au 1er chargement). Retardé du fondu de l'overlay → démarre quand le header est visible.
  const rotate = useSharedValue(0);
  useEffect(() => {
    const { amplitude: a, step } = Motion.flashShake;
    rotate.value = withDelay(
      Motion.overlay.fadeOut,
      withSequence(
        withTiming(a, { duration: step }),
        withTiming(-a, { duration: step }),
        withTiming(a, { duration: step }),
        withTiming(-a * 0.6, { duration: step }),
        withTiming(a * 0.3, { duration: step }),
        withTiming(0, { duration: step }),
      ),
    );
    // Animation-only : se rejoue uniquement quand le profil change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileId]);

  const flashStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotate.value}deg` }],
  }));

  return (
    <View style={styles.header}>
      <View style={styles.title}>
        <Text variant="display">{profile?.name}</Text>
        <Text variant="h2" color={Colors.text} style={styles.age}>
          , {profile?.age}
        </Text>
      </View>

      <View style={styles.actions}>
        <PressableScale hitSlop={8} accessibilityLabel="Rewind">
          <Ionicons name="arrow-undo-outline" size={26} color={Colors.text} />
        </PressableScale>
        <PressableScale
          hitSlop={8}
          accessibilityLabel="Filters"
          onPress={() => router.push("/preferences")}
        >
          <Ionicons name="options-outline" size={26} color={Colors.text} />
        </PressableScale>
        <PressableScale hitSlop={8} accessibilityLabel="Boost">
          <Animated.View style={flashStyle}>
            <Ionicons name="flash" size={26} color={Colors.accent} />
          </Animated.View>
        </PressableScale>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  title: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  age: {
    fontWeight: "400",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
});
