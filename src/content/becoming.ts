import type { PillarId } from "@/lib/types";

export const becomingIntro = {
  eyebrow: "Growth",
  title: "Six areas I’m working on",
  body: "Click any area to see what I’m focusing on. This is not a scoreboard — it’s a reminder of how I want to grow.",
};

export const pillars: {
  id: PillarId;
  name: string;
  signal: string;
  focus: string;
}[] = [
  {
    id: "physical",
    name: "Physical",
    signal: "Build a strong body",
    focus: "Go to the gym regularly. Get stronger and healthier over time.",
  },
  {
    id: "mental",
    name: "Mental",
    signal: "Stay sharp and calm",
    focus: "Read more. Play chess to practice patience and clear thinking.",
  },
  {
    id: "professional",
    name: "Professional",
    signal: "Become a great engineer",
    focus: "Keep learning software development and improve my craft for life.",
  },
  {
    id: "emotional",
    name: "Emotional",
    signal: "Handle life with maturity",
    focus: "Build deep friendships and show up for people who matter.",
  },
  {
    id: "creative",
    name: "Creative",
    signal: "Capture beautiful moments",
    focus: "Practice photography until my photos feel wallpaper-worthy.",
  },
  {
    id: "social",
    name: "Social",
    signal: "Make people better",
    focus: "Be someone whose presence helps friends and family grow.",
  },
];
