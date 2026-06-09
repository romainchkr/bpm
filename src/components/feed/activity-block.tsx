import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";

import { HeartbeatGraphic } from "@/components/icons";
import { Tag } from "@/components/ui/tag";
import { Text } from "@/components/ui/text";
import {
  CategoryColors,
  Colors,
  Radius,
  Spacing,
  type CategoryKey,
} from "@/constants/theme";
import type { Sport } from "@/types/profile";

/** Icône MaterialCommunityIcons par catégorie de sport. */
const SPORT_ICONS: Record<CategoryKey, keyof typeof MaterialCommunityIcons.glyphMap> = {
  hiking: "hiking",
  running: "run",
  yoga: "yoga",
};

interface ActivityBlockProps {
  sports: Sport[];
}

/** Bloc activity : liste de sports (tuile + nom + pill fréquence) sur fond "heartbeat" fondu. */
export function ActivityBlock({ sports }: ActivityBlockProps) {
  return (
    <View style={styles.container}>
      <View style={styles.graphic} pointerEvents="none">
        <HeartbeatGraphic />
      </View>
      {/* Fondu noir→transparent : seule la moitié droite du heartbeat reste visible. */}
      <LinearGradient
        colors={[Colors.card, "transparent"]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        locations={[0.4, 0.95]}
        style={styles.graphic}
        pointerEvents="none"
      />

      {sports.map((sport, index) => {
        const color = CategoryColors[sport.key];
        // Petite rotation alternée des tuiles : gauche, droite, gauche…
        const rotate = index % 2 === 0 ? "-8deg" : "8deg";
        return (
          <View key={sport.key} style={styles.row}>
            <View style={[styles.tile, { backgroundColor: color, transform: [{ rotate }] }]}>
              <MaterialCommunityIcons
                name={SPORT_ICONS[sport.key]}
                size={20}
                color={Colors.onLight}
              />
            </View>
            <Text variant="h2" style={styles.label}>
              {sport.label}
            </Text>
            <Tag label={sport.frequency} color={color} />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  graphic: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  tile: {
    width: 40,
    height: 40,
    borderRadius: Radius.tile,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    flexShrink: 1,
  },
});
