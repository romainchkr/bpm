import { useRouter } from "expo-router";
import { Fragment } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PreferenceRow } from "@/components/preferences";
import { SheetHeader } from "@/components/ui";
import { Text } from "@/components/ui/text";
import { Colors, Spacing } from "@/constants/theme";
import { preferenceSections } from "@/lib/preferences-data";

/**
 * Écran modal « Preferences » (slide du bas → haut, cf. `presentation: "modal"`
 * dans le Stack racine). Piloté par les données : il mappe `preferenceSections`.
 */
export default function PreferencesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <SheetHeader title="Preferences" onClose={() => router.back()} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {preferenceSections.map((section, sectionIndex) => (
          <Fragment key={sectionIndex}>
            {!!section.title && (
              <Text variant="bodySm" color={Colors.textSecondary} style={styles.sectionTitle}>
                {section.title}
              </Text>
            )}

            {section.items.map((item) => {
              const { route } = item;
              return (
                <PreferenceRow
                  key={item.title}
                  {...item}
                  onPress={route ? () => router.push(route) : undefined}
                />
              );
            })}
          </Fragment>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.md,
  },
  scroll: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
    gap: Spacing.sm + Spacing.xs,
  },
  sectionTitle: {
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
  },
});
