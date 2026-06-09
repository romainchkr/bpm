import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

import { Text } from "@/components/ui/text";
import { Colors, Radius, Spacing } from "@/constants/theme";

interface PromptBlockProps {
  question: string;
  answer: string;
}

/**
 * Bloc prompt : tuile icône (clin d'œil "BPM"), question (label) et réponse mise en avant.
 */
export function PromptBlock({ question, answer }: PromptBlockProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconTile}>
        <MaterialCommunityIcons name="heart-pulse" size={22} color={Colors.text} />
      </View>
      <Text variant="subtitle" color={Colors.textSecondary}>
        {question}
      </Text>
      <Text variant="h1">{answer}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    paddingBottom: 112,
    gap: Spacing.sm,
  },
  iconTile: {
    width: 40,
    height: 40,
    borderRadius: Radius.tile,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xs,
    transform: [{ rotate: "-8deg" }],
  },
});
