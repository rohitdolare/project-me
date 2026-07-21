import type { SignalEntry, StatusField } from "@/lib/types";

export const currentFocus = {
  primary: "Building this personal website",
  secondary: "Also: gym, reading, photography practice",
};

export const statusFields: StatusField[] = [
  {
    label: "Coding",
    value: "This website",
    detail: "Next.js, animations, and a cleaner personal home",
  },
  {
    label: "Reading",
    value: "One book at a time",
    detail: "Trying to finish more, start less",
  },
  {
    label: "Gym",
    value: "Showing up consistently",
    detail: "Building the habit first",
  },
  {
    label: "Photography",
    value: "@_r_vision",
    detail: "Practice shots + Instagram",
  },
  {
    label: "Chess",
    value: "rohit_is_learning",
    detail: "Live rating from Chess.com below",
  },
  {
    label: "Travel",
    value: "Planning the next trip",
    detail: "Road trips, treks, and new places",
  },
];

export const atmosphere = [
  {
    label: "Anime",
    value: "I like stories about growth, friendship, and becoming stronger.",
  },
  {
    label: "Right now",
    value: "Quietly building — and trying to act more, overthink less.",
  },
];

export const signalLog: SignalEntry[] = [
  {
    date: "2026-07",
    title: "Website launched",
    note: "First version of my personal site is live.",
  },
  {
    date: "2026-06",
    title: "Back to basics",
    note: "Focused again on gym, reading, coding, and photography.",
  },
  {
    date: "2026-05",
    title: "Less thinking, more doing",
    note: "I named my biggest problem: hesitation. Working on it.",
  },
];
