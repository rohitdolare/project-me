import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { RoomHeader } from "@/components/glass/RoomHeader";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { Reveal } from "@/components/motion/Reveal";
import { SocialPills } from "@/components/glass/SocialPills";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Signal",
};

export default function ContactPage() {
  return (
    <main className="room-shell flex min-h-[70vh] flex-col justify-center">
      <RoomHeader
        room="Signal · Contact"
        title="Send a frequency."
        body={profile.contactInvite}
      />

      <Reveal className="mb-6">
        <SocialPills />
      </Reveal>

      <Reveal>
        <GlassPanel strong className="max-w-xl p-8 md:p-10">
          <p className="text-[10px] uppercase tracking-[0.24em] text-accent">
            Open channel
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="display mt-4 block text-2xl font-semibold text-fg transition hover:text-accent md:text-3xl"
          >
            {profile.email}
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={profile.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm hover:text-accent"
            >
              {profile.instagramHandle} <ArrowUpRight size={14} />
            </a>
            <a
              href={profile.chessUrl}
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm hover:text-accent"
            >
              Chess.com <ArrowUpRight size={14} />
            </a>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-fg-muted">
            No corporate pitch deck required. If the signal is real — code, trail,
            frame, or long game — reach out.
          </p>
        </GlassPanel>
      </Reveal>
    </main>
  );
}
