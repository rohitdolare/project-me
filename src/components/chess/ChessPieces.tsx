import { cn } from "@/lib/utils";

type IconProps = {
  className?: string;
};

function PieceShell({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0 text-accent", className)}
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function KnightIcon({ className }: IconProps) {
  return (
    <PieceShell className={className}>
      <path
        d="M18 52h28M22 52c0-8 2-14 8-18 3-2 5-5 5-9 0-2-1-4-3-5 4 0 9 2 12 6 2 3 3 6 3 10 0 8-5 13-12 16"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 20c-2-3-2-7 1-10 2 3 5 4 8 4-1 3-3 5-6 6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30.5" cy="16.5" r="1.4" fill="currentColor" />
    </PieceShell>
  );
}

export function BishopIcon({ className }: IconProps) {
  return (
    <PieceShell className={className}>
      <path
        d="M20 52h24M24 52c1-10 5-16 8-20 2-3 3-6 3-9 0-4-2-7-5-9 5 1 10 5 12 11 1 3 1 6-1 9-3 5-7 11-7 18"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30 14l4 8"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="11" r="2.2" fill="currentColor" />
    </PieceShell>
  );
}

export function PawnIcon({ className }: IconProps) {
  return (
    <PieceShell className={className}>
      <path
        d="M22 52h20M26 52c1-8 3-12 6-14 2-1 3-3 3-5a5 5 0 1 0-10 0c0 2 1 4 3 5 3 2 5 6 6 14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="24" r="5" stroke="currentColor" strokeWidth="2.4" />
    </PieceShell>
  );
}

export function RookIcon({ className }: IconProps) {
  return (
    <PieceShell className={className}>
      <path
        d="M18 52h28M22 52V28l-3-8h8l2 4h6l2-4h8l-3 8v24"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 28h16"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </PieceShell>
  );
}

export function pieceForControl(key: string) {
  switch (key) {
    case "rapid":
      return KnightIcon;
    case "blitz":
      return BishopIcon;
    case "bullet":
      return PawnIcon;
    case "daily":
      return RookIcon;
    default:
      return KnightIcon;
  }
}
