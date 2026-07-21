import { Camera, MapPin, Cake, ArrowUpRight, Flame } from "lucide-react";
import { profile } from "@/content/profile";
import { KnightIcon } from "@/components/chess/ChessPieces";

export function SocialPills() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="glass inline-flex min-h-9 items-center gap-2 rounded-full px-3 py-1.5 text-xs text-fg-muted">
        <Cake size={13} className="text-accent" />
        {profile.bornLabel}
      </span>
      <span className="glass inline-flex min-h-9 items-center gap-2 rounded-full px-3 py-1.5 text-xs text-fg-muted">
        <MapPin size={13} className="text-accent" />
        {profile.location}
      </span>
      <a
        href="/dashboard#inspiration"
        className="glass inline-flex min-h-9 items-center gap-2 rounded-full px-3 py-1.5 text-xs text-fg transition hover:border-accent-warm/50 hover:text-accent-warm"
      >
        <Flame size={13} className="text-accent-warm" />
        Inspired by {profile.biggestInspiration}
      </a>
      <a
        href={profile.instagramUrl}
        target="_blank"
        rel="noreferrer"
        className="glass inline-flex min-h-9 items-center gap-2 rounded-full px-3 py-1.5 text-xs text-fg transition hover:border-accent/40 hover:text-accent"
      >
        <Camera size={13} />
        {profile.instagramHandle}
        <ArrowUpRight size={12} />
      </a>
      <a
        href={profile.chessUrl}
        target="_blank"
        rel="noreferrer"
        className="glass inline-flex min-h-9 items-center gap-2 rounded-full px-3 py-1.5 text-xs text-fg transition hover:border-accent/40 hover:text-accent"
      >
        <KnightIcon className="h-3.5 w-3.5" />
        {profile.chessUsername}
        <ArrowUpRight size={12} />
      </a>
    </div>
  );
}
