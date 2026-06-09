import { ActivityBlock } from "@/components/feed/activity-block";
import { PhotoBlock } from "@/components/feed/photo-block";
import { PromptBlock } from "@/components/feed/prompt-block";
import { StatsBlock } from "@/components/feed/stats-block";
import type { ProfileBlock } from "@/types/profile";

/**
 * Aiguille un bloc du feed vers le composant correspondant à son `type`.
 * Ajouter un type de bloc = ajouter un case ici + l'étendre dans types/profile.ts.
 */
export function BlockRenderer({ block }: { block: ProfileBlock }) {
  switch (block.type) {
    case "photo":
      return (
        <PhotoBlock
          uri={block.uri}
          private={block.private}
          unlockTitle={block.unlockTitle}
          unlockSubtitle={block.unlockSubtitle}
        />
      );
    case "activity":
      return <ActivityBlock sports={block.sports} />;
    case "prompt":
      return <PromptBlock question={block.question} answer={block.answer} />;
    case "stats":
      return <StatsBlock items={block.items} tagline={block.tagline} />;
  }
}
