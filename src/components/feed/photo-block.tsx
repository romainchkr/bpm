import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Colors, Spacing } from "@/constants/theme";

interface PhotoBlockProps {
  uri: string;
  private?: boolean;
  unlockTitle?: string;
  unlockSubtitle?: string;
}

/**
 * Bloc photo : image plein cadre (ratio portrait).
 * Variante `private` : image floutée + overlay "Unlock the picture" et CTA "Add a photo".
 */
export function PhotoBlock({
  uri,
  private: isPrivate,
  unlockTitle = "Unlock the picture",
  unlockSubtitle,
}: PhotoBlockProps) {
  return (
    <View style={styles.wrapper}>
      <Image
        source={{ uri }}
        style={styles.image}
        contentFit="cover"
        transition={250}
        blurRadius={isPrivate ? 95 : 0}
      />

      {isPrivate && (
        <View style={styles.overlay}>
          <Ionicons name="eye-off-outline" size={36} color={Colors.text} />
          <Text variant="h2" style={styles.center}>
            {unlockTitle}
          </Text>
          {!!unlockSubtitle && (
            <Text variant="body" color={Colors.textSecondary} style={styles.center}>
              {unlockSubtitle}
            </Text>
          )}
          <Button title="Add a photo" variant="primary" pill style={styles.cta} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    aspectRatio: 3 / 4,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xl,
    backgroundColor: "rgba(10,10,12,0.55)",
  },
  center: {
    textAlign: "center",
  },
  cta: {
    marginTop: Spacing.md,
    paddingHorizontal: Spacing.xl,
  },
});
