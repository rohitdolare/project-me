import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cricket } from "@/content/cricket";
import { GlassPanel } from "@/components/glass/GlassPanel";

/** Compact inspiration signal for Portal */
export function InspirationPulse() {
  const hero = cricket.photos[0];

  return (
    <Link href="/dashboard#inspiration" className="block h-full">
      <GlassPanel className="group relative h-full overflow-hidden p-0 transition hover:border-accent/40">
        <div className="relative aspect-[16/11] min-h-[140px]">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            className="object-cover object-top transition duration-700 group-hover:scale-[1.03]"
            sizes="400px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-accent-warm">
              {cricket.tag}
            </p>
            <div className="mt-1 flex items-end justify-between gap-2">
              <p className="display text-xl font-semibold text-fg">
                {cricket.headline}
              </p>
              <ArrowUpRight
                size={16}
                className="mb-1 shrink-0 text-fg-muted transition group-hover:text-accent"
              />
            </div>
            <p className="mt-0.5 text-xs text-fg-muted">{cricket.subhead}</p>
          </div>
        </div>
      </GlassPanel>
    </Link>
  );
}
