"use client";

import { GlassNav } from "@/components/glass/GlassNav";
import { PageTransition } from "@/components/motion/PageTransition";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <div className="atmosphere" aria-hidden />
      <GlassNav />
      <PageTransition>{children}</PageTransition>
    </SmoothScroll>
  );
}
