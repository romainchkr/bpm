import type { Profile } from "@/types/profile";

/**
 * Mock data + faux "fetch".
 * On simule un appel réseau (Promise + délai) pour que React Query gère les états
 * loading/error/success comme avec une vraie API. Le jour où un backend existe, seule
 * cette couche change — hooks, composants et UI restent identiques.
 *
 * Les valeurs reprennent les maquettes ; les photos sont des URLs distantes (les captures
 * fournies étant des screenshots, pas des photos exploitables).
 */

const MARGAUX: Profile = {
  id: "1",
  name: "Margaux",
  age: 28,
  blocks: [
    {
      type: "photo",
      uri: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1000&q=80",
    },
    {
      type: "activity",
      sports: [
        { key: "hiking", label: "Hiking", frequency: "1-2/week" },
        { key: "running", label: "Running", frequency: "1-2/week" },
        { key: "yoga", label: "Yoga", frequency: "1-2/week" },
      ],
    },
    {
      type: "prompt",
      question: "My typical Sunday is...",
      answer: "Courir, repos et pourquoi pas une expo",
    },
    {
      type: "photo",
      uri: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1000&q=80",
    },
    {
      type: "prompt",
      question: "I track my workouts with...",
      answer: "Strava",
    },
    {
      type: "stats",
      items: [
        { value: "162", label: "cm" },
        { value: "Paris", label: "city" },
      ],
      tagline: { title: "Endurance", subtitle: "The long game, no stopwatch" },
    },
    {
      type: "photo",
      uri: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1000&q=80",
      private: true,
      unlockTitle: "Unlock the picture",
      unlockSubtitle: "Add a 3rd picture of you to see all",
    },
    {
      type: "prompt",
      question: "Morning or evening, my workout slot is...",
      answer: "Ça dépends mais souvent matin mais si je travaille soir",
    },
  ],
};

const CAMILLE: Profile = {
  id: "2",
  name: "Camille",
  age: 26,
  blocks: [
    {
      type: "photo",
      uri: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=1000&q=80",
    },
    {
      type: "prompt",
      question: "My typical Sunday is...",
      answer: "Grasse mat', brunch et une longue balade à vélo",
    },
    {
      type: "activity",
      sports: [
        { key: "yoga", label: "Yoga", frequency: "3-4/week" },
        { key: "running", label: "Running", frequency: "1-2/week" },
        { key: "hiking", label: "Climbing", frequency: "1-2/week" },
      ],
    },
    {
      type: "photo",
      uri: "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?w=1000&q=80",
    },
    {
      type: "prompt",
      question: "I track my workouts with...",
      answer: "Apple Watch, surtout pour le yoga",
    },
    {
      type: "stats",
      items: [
        { value: "170", label: "cm" },
        { value: "Lyon", label: "city" },
      ],
      tagline: { title: "Flow", subtitle: "Slow mornings, steady pace" },
    },
    {
      type: "photo",
      uri: "https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=1000&q=80",
      private: true,
      unlockTitle: "Unlock the picture",
      unlockSubtitle: "Add a 3rd picture of you to see all",
    },
    {
      type: "prompt",
      question: "Morning or evening, my workout slot is...",
      answer: "Plutôt le soir, ça décompresse de la journée",
    },
  ],
};

/** Profils du feed, dans l'ordre du cycle (like/pass → suivant, en boucle). */
export const PROFILES = [MARGAUX, CAMILLE];

/**
 * Simule GET /profiles (la liste).
 * On charge tous les profils d'un coup au lancement : le feed boucle ensuite en mémoire
 * sur un index. À terme, la pagination (refetch des N suivants) remplacerait juste cette
 * couche, sans toucher à l'UI.
 */
export function fetchProfiles(): Promise<Profile[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(PROFILES), 500);
  });
}
