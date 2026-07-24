"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { GlassPanel } from "@/components/glass/GlassPanel";
import {
  BishopIcon,
  KnightIcon,
  PawnIcon,
  RookIcon,
} from "@/components/chess/ChessPieces";
import type { ChessPulseData } from "@/lib/chess";
import { cn } from "@/lib/utils";

type ChessPulseProps = {
  data: ChessPulseData;
  compact?: boolean;
  className?: string;
};

function CountUp({ value }: { value?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 80, damping: 20 });
  const display = useTransform(spring, (v) => Math.round(v).toString());

  useEffect(() => {
    if (inView && typeof value === "number") motionValue.set(value);
  }, [inView, value, motionValue]);

  if (typeof value !== "number") return <span>—</span>;

  return <motion.span ref={ref}>{display}</motion.span>;
}

function ControlIcon({
  controlKey,
  className,
}: {
  controlKey: string;
  className?: string;
}) {
  switch (controlKey) {
    case "blitz":
      return <BishopIcon className={className} />;
    case "bullet":
      return <PawnIcon className={className} />;
    case "daily":
      return <RookIcon className={className} />;
    case "rapid":
    default:
      return <KnightIcon className={className} />;
  }
}

export function ChessPulse({ data, compact, className }: ChessPulseProps) {
  const primaryKey = data.primary?.key ?? "rapid";

  if (compact) {
    return (
      <a
        href={data.url}
        target="_blank"
        rel="noreferrer"
        className={cn(
          "glass group flex min-h-[120px] items-center gap-3 rounded-2xl p-3 transition hover:border-accent/40",
          className,
        )}
      >
        {data.avatar ? (
          <Image
            src={data.avatar}
            alt={data.username}
            width={48}
            height={48}
            className="rounded-xl object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-dim">
            <ControlIcon controlKey={primaryKey} className="h-7 w-7" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-[10px] uppercase tracking-[0.2em] text-accent">
            Chess {data.online ? "· live" : "· offline"}
          </p>
          <p className="flex items-center gap-1.5 truncate font-medium text-fg">
            <ControlIcon controlKey={primaryKey} className="h-4 w-4" />
            {data.primary?.label ?? "Rating"}{" "}
            <span className="text-accent">{data.primary?.last ?? "—"}</span>
          </p>
          <p className="truncate text-xs text-fg-muted">{data.username}</p>
        </div>
        <ArrowUpRight
          size={16}
          className="shrink-0 text-fg-muted transition group-hover:text-accent"
        />
      </a>
    );
  }

  return (
    <GlassPanel strong className={cn("w-full max-w-full overflow-hidden p-0", className)}>
      <div className="flex flex-col gap-4 border-b border-glass-border/60 px-4 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-5 md:px-8">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          {data.avatar ? (
            <Image
              src={data.avatar}
              alt={data.username}
              width={64}
              height={64}
              className="h-12 w-12 shrink-0 rounded-xl object-cover sm:h-16 sm:w-16 sm:rounded-2xl"
            />
          ) : (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-dim sm:h-16 sm:w-16 sm:rounded-2xl">
              <KnightIcon className="h-7 w-7 sm:h-9 sm:w-9" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
              Chess.com {data.online ? "· live ratings" : "· offline"}
            </p>
            <h2 className="display mt-1 truncate text-xl font-semibold text-fg sm:text-2xl md:text-3xl">
              {data.username}
            </h2>
            <p className="truncate text-sm text-fg-muted">
              {data.name ?? "Rohit Dolare"}
              {data.location ? ` · ${data.location}` : ""}
            </p>
          </div>
        </div>
        <a
          href={data.url}
          target="_blank"
          rel="noreferrer"
          className="glass inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm transition hover:text-accent sm:w-auto"
        >
          Open profile <ArrowUpRight size={14} />
        </a>
      </div>

      {data.controls.length > 0 ? (
        <div className="grid grid-cols-2 gap-px bg-glass-border/40 lg:grid-cols-4">
          {data.controls.map((control) => (
            <div key={control.key} className="min-w-0 bg-bg-elevated/80 p-4 sm:p-5 md:p-6">
              <div className="flex items-center gap-2">
                <ControlIcon controlKey={control.key} className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                <p className="truncate text-[10px] uppercase tracking-[0.2em] text-fg-muted">
                  {control.label}
                </p>
              </div>
              <p className="display mt-2 text-2xl font-semibold text-fg sm:text-3xl">
                <CountUp value={control.last} />
              </p>
              <p className="mt-1 text-xs text-fg-muted">
                Best {control.best ?? "—"}
              </p>
              {(control.win != null || control.loss != null) && (
                <p className="mt-2 text-[11px] text-fg-muted sm:mt-3 sm:text-xs">
                  {control.win ?? 0}W · {control.loss ?? 0}L · {control.draw ?? 0}D
                </p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="px-4 py-8 text-sm text-fg-muted sm:px-6 md:px-8">
          Couldn’t load Chess.com right now.{" "}
          <a href={data.url} className="text-accent underline-offset-2 hover:underline">
            Open my profile
          </a>{" "}
          instead.
        </div>
      )}

      {data.tacticsHigh != null && (
        <div className="border-t border-glass-border/60 px-4 py-4 text-sm text-fg-muted sm:px-6 md:px-8">
          Tactics high:{" "}
          <span className="font-medium text-accent">{data.tacticsHigh}</span>
          {data.primary && (
            <>
              {" "}
              · Main mode: {data.primary.label}{" "}
              <span className="text-fg">{data.primary.last}</span>
            </>
          )}
        </div>
      )}
    </GlassPanel>
  );
}
