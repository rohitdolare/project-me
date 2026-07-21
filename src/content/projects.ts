import type { Project } from "@/lib/types";

export const codingIntro = {
  headline: "The lab",
  body: "Coding isn’t a job title. It’s a lifelong craft I’m refusing to plateau in. Systems, interfaces, the strange pleasure of making something exist that didn’t.",
};

export const projects: Project[] = [
  {
    title: "Living Digital Home",
    status: "active",
    summary:
      "A cinematic personal world — glass, motion, rooms of becoming. Not a portfolio template.",
    stack: ["Next.js", "R3F", "Framer Motion", "Tailwind"],
  },
  {
    title: "Systems practice",
    status: "active",
    summary:
      "Ongoing experiments in architecture, APIs, and interfaces that feel inevitable.",
    stack: ["TypeScript", "React", "Node"],
  },
  {
    title: "Open experiments",
    status: "paused",
    summary:
      "Side builds that teach more than they ship. Logged here so they don’t vanish.",
    stack: ["Various"],
  },
];
