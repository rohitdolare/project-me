import type { SignalEntry, StatusField } from "@/lib/types";

export const currentFocus = {
  primary: "Ship this living digital home",
  secondary: "Gym + reading + lens discipline",
};

export const statusFields: StatusField[] = [
  {
    label: "Build",
    value: "Living Digital Home",
    detail: "Next.js · glass · R3F — a world, not a portfolio",
  },
  {
    label: "Reading",
    value: "Deep work in rotation",
    detail: "One book open. No stack theater.",
  },
  {
    label: "Training",
    value: "Gym — showing up",
    detail: "Consistency over spectacle",
  },
  {
    label: "Lens",
    value: "@_r_vision",
    detail: "Photography · Instagram darkroom",
  },
  {
    label: "Board",
    value: "rohit_is_learning",
    detail: "Live Chess.com pulse below",
  },
  {
    label: "Field",
    value: "Next road / trek queued",
    detail: "Maps waiting to be walked",
  },
];

export const atmosphere = [
  {
    label: "Anime",
    value: "Growth arcs. Perseverance. Shadow work.",
  },
  {
    label: "Mood",
    value: "Building in silence. Moving anyway.",
  },
];

export const signalLog: SignalEntry[] = [
  {
    date: "2026-07",
    title: "World online",
    note: "First public cut of the digital home. Glass, motion, rooms.",
  },
  {
    date: "2026-06",
    title: "Forge reset",
    note: "Re-centered on four disciplines: gym, reading, code, lens.",
  },
  {
    date: "2026-05",
    title: "Action over theory",
    note: "Named the bottleneck: hesitation. Started treating it as a boss fight.",
  },
];
