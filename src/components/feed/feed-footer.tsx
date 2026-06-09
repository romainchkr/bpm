import { StyleSheet, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Spacing } from "@/constants/theme";

/** Pied de feed : action discrète "Block & Report". */
export function FeedFooter() {
  return (
    <View style={styles.container}>
      <Button title="Block & Report" variant="subtle" size="sm" pill />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: Spacing.md,
  },
});
