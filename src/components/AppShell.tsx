"use client";

import { ContactFab } from "@/components/ContactFab";
import { GlassNav } from "@/components/glass/GlassNav";
import { SiteFooter } from "@/components/glass/SiteFooter";
import { PageTransition } from "@/components/motion/PageTransition";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <div className="atmosphere" aria-hidden />
      <GlassNav />
      <PageTransition>
        <div className="flex min-h-full flex-col">
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </div>
      </PageTransition>
      <ContactFab />
    </SmoothScroll>
  );
}
