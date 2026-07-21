import type { PillarId } from "@/lib/types";

export const pillars: {
  id: PillarId;
  name: string;
  signal: string;
  focus: string;
}[] = [
  {
    id: "physical",
    name: "Physical",
    signal: "Body as instrument",
    focus: "Gym consistency. Capacity before aesthetics.",
  },
  {
    id: "mental",
    name: "Mental",
    signal: "Clarity under noise",
    focus: "Reading as training. Chess as patience practice.",
  },
  {
    id: "professional",
    name: "Professional",
    signal: "Craft without ceiling",
    focus: "Become an exceptional engineer. Learn for life.",
  },
  {
    id: "emotional",
    name: "Emotional",
    signal: "Depth without collapse",
    focus: "Fewer friendships. Higher voltage. Show up.",
  },
  {
    id: "creative",
    name: "Creative",
    signal: "Light as memory",
    focus: "Photography that could hang as wallpaper — or haunt.",
  },
  {
    id: "social",
    name: "Social",
    signal: "Presence that lifts",
    focus: "Leave people better. Not louder — better.",
  },
];
