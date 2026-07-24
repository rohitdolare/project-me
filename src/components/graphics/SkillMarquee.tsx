"use client";

import { profile } from "@/content/profile";

/** Infinite horizontal skill ribbon for visual energy. */
export function SkillMarquee() {
  const items = [...profile.skills, ...profile.skills];

  return (
    <div
      className="relative z-10 overflow-hidden border-y border-line py-3"
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-bg to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-bg to-transparent sm:w-24" />
      <div className="marquee-track flex w-max gap-8 whitespace-nowrap">
        {items.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="display text-sm font-semibold tracking-wide text-fg-muted/70 sm:text-base"
          >
            <span className="mr-8 text-accent/50">◇</span>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
