"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(126,224,255,0.12),transparent_55%)]" />
    ),
  },
);

export function HeroCanvas() {
  return <HeroScene />;
}
