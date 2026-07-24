import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ChessPulse } from "@/components/chess/ChessPulse";
import { InteractiveChessBoard } from "@/components/chess/InteractiveChessBoard";
import { photoIntro, photos } from "@/content/photos";
import { profile } from "@/content/profile";
import type { ChessPulseData } from "@/lib/chess";

export function HobbiesSection({ chess }: { chess: ChessPulseData }) {
  return (
    <section id="hobbies" className="section-shell scroll-mt-24">
      <Reveal>
        <p className="section-label">Hobbies</p>
        <h2 className="display mt-3 max-w-2xl text-[1.75rem] font-semibold leading-tight text-fg sm:text-3xl md:text-4xl">
          Chess & photography.
        </h2>
        <p className="mt-4 max-w-xl text-sm text-fg-muted sm:text-base">
          Outside of shipping product — strategy on the board and frames through the
          lens.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-2 lg:gap-16">
        <Reveal delay={0.06} className="min-w-0">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
            Chess
          </p>
          <h3 className="display text-xl font-semibold text-fg sm:text-2xl">
            Play a move
          </h3>
          <p className="mt-2 mb-5 text-sm text-fg-muted sm:mb-6">
            Interactive board plus live Chess.com stats.
          </p>
          <div className="mx-auto w-full min-w-0 max-w-sm sm:mx-0">
            <InteractiveChessBoard />
          </div>
          <div className="mt-6 min-w-0 sm:mt-8">
            <ChessPulse data={chess} />
          </div>
        </Reveal>

        <Reveal delay={0.12} className="min-w-0">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
            {photoIntro.headline}
          </p>
          <h3 className="display text-xl font-semibold text-fg sm:text-2xl">
            Through the lens
          </h3>
          <p className="mt-2 mb-5 text-sm text-fg-muted sm:mb-6">{photoIntro.body}</p>

          {/* Mobile: horizontal snap strip — data-lenis-prevent keeps swipe native */}
          <div
            data-lenis-prevent
            className="photo-scroll flex gap-3 overflow-x-auto overscroll-x-contain pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0"
          >
            {photos.map((photo, i) => (
              <figure
                key={photo.src}
                className={`relative shrink-0 overflow-hidden rounded-lg border border-line ${
                  i === 0
                    ? "aspect-[4/5] w-[min(72vw,18rem)] sm:col-span-2 sm:w-auto sm:max-w-none sm:aspect-[16/10]"
                    : "aspect-[4/5] w-[min(58vw,14rem)] sm:w-auto sm:max-w-none"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 72vw, 25vw"
                  className="object-cover transition duration-500 hover:scale-[1.03]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/85 via-bg/40 to-transparent p-3 pt-8 text-xs text-fg">
                  <span className="font-medium">{photo.caption}</span>
                  {photo.location && (
                    <span className="mt-0.5 block text-[10px] text-fg-muted">
                      {photo.location}
                    </span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>

          <a
            href={profile.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-fg transition hover:text-accent sm:mt-6"
          >
            {profile.instagramHandle} on Instagram
            <ArrowUpRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
