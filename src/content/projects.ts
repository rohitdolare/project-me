import type { Project } from "@/lib/types";

export const codingIntro = {
  headline: "Projects",
  body: "Coding is one of the biggest skills I want to master. Here are things I’m building and learning from.",
};

export const projects: Project[] = [
  {
    title: "This personal website",
    status: "active",
    summary:
      "My digital home — glass UI, live chess stats, photography links, travel map, and life updates.",
    stack: ["Next.js", "React Three Fiber", "Framer Motion", "Tailwind"],
  },
  {
    title: "Learning by building",
    status: "active",
    summary:
      "Small projects to get better at TypeScript, React, APIs, and clean UI.",
    stack: ["TypeScript", "React", "Node"],
  },
  {
    title: "Side experiments",
    status: "paused",
    summary:
      "Ideas I’m exploring. Some will grow into real projects later.",
    stack: ["Various"],
  },
];
