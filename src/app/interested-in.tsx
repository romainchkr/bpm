import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { Button, SelectOption, SheetHeader } from "@/components/ui";
import { Colors, Spacing } from "@/constants/theme";
import { interestedInOptions, type InterestedIn } from "@/lib/preferences-data";

/** Valeur courante de la préférence (mock — pas de backend pour l'instant). */
const CURRENT: InterestedIn = "Women";

/**
 * Sheet « I'm interested in » : select natif (form sheet, cf. _layout.tsx).
 * Sélection en state local ; Save ferme la sheet. La persistance vers le feed
 * (store/Context) reste à câbler quand il y aura une vraie source de données.
 */
export default function InterestedInSheet() {
  const router = useRouter();
  const [selected, setSelected] = useState<InterestedIn>(CURRENT);

  const dirty = selected !== CURRENT;

  return (
    <View style={[styles.container, { paddingTop: Spacing.md }]}>
      <SheetHeader
        title="I'm interested in"
        subtitle="Choose who you want to meet"
        onClose={() => router.back()}
      />

      <View style={styles.options}>
        {interestedInOptions.map((option) => (
          <SelectOption
            key={option}
            label={option}
            selected={selected === option}
            onPress={() => setSelected(option)}
          />
        ))}
      </View>

      <View style={styles.footer}>
        <Button
          title="Save"
          pill
          fullWidth
          textVariant="h3"
          variant={dirty ? "white" : "subtle"}
          disabled={!dirty}
          onPress={() => router.back()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // Fond opaque jusqu'aux coins : un root non-opaque laisse transparaître le
    // bord "Liquid Glass" iOS 26 (cf. sheetCornerRadius dans _layout.tsx).
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.md,
  },
  options: {
    marginTop: Spacing.lg,
    gap: Spacing.sm + Spacing.xs,
  },
  footer: {
    marginTop: "auto",
    // Écart minimum garanti au-dessus du Save, même si la sheet est pleine
    // (le marginTop "auto" retombe à 0 → sinon le bouton colle aux options).
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
});
