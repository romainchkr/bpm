import { useRef, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useProfiles } from "@/api/use-profile";
import { ActionOverlay, type ActionType } from "@/components/feed/action-overlay";
import { BlockRenderer } from "@/components/feed/block-renderer";
import { FeedFooter } from "@/components/feed/feed-footer";
import { FeedHeader } from "@/components/feed/feed-header";
import { ProfileCard } from "@/components/feed/profile-card";
import { IconButton } from "@/components/ui/icon-button";
import { Colors, Spacing } from "@/constants/theme";
import type { ProfileBlock } from "@/types/profile";

/** Un bloc affiche un cœur (like), sauf les stats et les photos verrouillées. */
function isLikeable(block: ProfileBlock): boolean {
  if (block.type === "stats") return false;
  if (block.type === "photo" && block.private) return false;
  return true;
}

export default function FeedScreen() {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);

  const { data: profiles, isLoading } = useProfiles();

  // Cycle entre les profils chargés (like/pass → suivant, en boucle).
  const [index, setIndex] = useState(0);
  // Action en cours d'animation (overlay like/pass). null = aucune.
  const [action, setAction] = useState<ActionType | null>(null);
  // Passe à true une fois le profil échangé sous l'overlay opaque → déclenche le fondu de sortie.
  const [revealed, setRevealed] = useState(false);

  if (isLoading || !profiles) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator color={Colors.accent} />
      </View>
    );
  }

  const profile = profiles[index];

  const handleAction = (type: ActionType) => {
    if (action) return; // ignore les taps pendant l'animation
    setRevealed(false);
    setAction(type);
  };

  // Fin du maintien : on échange le profil PENDANT que l'overlay est encore opaque (pas de flicker),
  // puis on autorise le fondu de sortie qui révèle le nouveau profil.
  const handleHoldEnd = () => {
    setIndex((i) => (i + 1) % profiles.length);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
    setRevealed(true);
  };

  const handleDone = () => {
    setAction(null);
    setRevealed(false);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <FeedHeader profileId={profile.id} />

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {profile.blocks.map((block, i) => (
          <ProfileCard
            // Inclure l'id du profil → remontage à chaque profil → le FadeInDown rejoue.
            key={`${profile.id}-${i}`}
            index={i}
            likeable={isLikeable(block)}
            onLike={() => handleAction("like")}
          >
            <BlockRenderer block={block} />
          </ProfileCard>
        ))}

        <FeedFooter />
      </ScrollView>

      {/* Bouton "pass" (X) flottant en bas à gauche, par-dessus la ScrollView. */}
      <View style={[styles.pass, { bottom: Spacing.md }]} pointerEvents="box-none">
        <IconButton
          icon="close"
          size={64}
          accessibilityLabel="Pass"
          onPress={() => handleAction("pass")}
        />
      </View>

      {action && (
        <ActionOverlay
          action={action}
          revealed={revealed}
          onHoldEnd={handleHoldEnd}
          onDone={handleDone}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  scroll: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xxl * 2,
    gap: Spacing.md,
  },
  pass: {
    position: "absolute",
    left: Spacing.lg,
  },
});
