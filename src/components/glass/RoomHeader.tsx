import { Reveal } from "@/components/motion/Reveal";

type RoomHeaderProps = {
  room: string;
  title: string;
  body?: string;
};

export function RoomHeader({ room, title, body }: RoomHeaderProps) {
  return (
    <div className="mb-12 max-w-3xl">
      <Reveal>
        <p className="mb-3 text-[11px] uppercase tracking-[0.28em] text-accent">
          {room}
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <h1 className="display text-4xl font-semibold leading-[1.05] text-fg md:text-6xl text-balance">
          {title}
        </h1>
      </Reveal>
      {body && (
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg-muted md:text-lg">
            {body}
          </p>
        </Reveal>
      )}
    </div>
  );
}
