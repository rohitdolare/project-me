import { profile } from "@/content/profile";

const UA = "RohitDolareDigitalHome/1.0 (personal site; contact via github)";
const BASE = "https://api.chess.com/pub/player";

export type ChessTimeControl = {
  key: string;
  label: string;
  last?: number;
  best?: number;
  win?: number;
  loss?: number;
  draw?: number;
};

export type ChessPulseData = {
  username: string;
  url: string;
  name?: string;
  avatar?: string;
  location?: string;
  joined?: number;
  online: boolean;
  controls: ChessTimeControl[];
  tacticsHigh?: number;
  primary?: ChessTimeControl;
};

type PlayerResponse = {
  username?: string;
  name?: string;
  avatar?: string;
  location?: string;
  url?: string;
  joined?: number;
};

type StatsBucket = {
  last?: { rating?: number; date?: number };
  best?: { rating?: number; date?: number };
  record?: { win?: number; loss?: number; draw?: number };
};

type StatsResponse = {
  chess_rapid?: StatsBucket;
  chess_blitz?: StatsBucket;
  chess_bullet?: StatsBucket;
  chess_daily?: StatsBucket;
  tactics?: { highest?: { rating?: number } };
};

async function chessFetch<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${BASE}/${path}`, {
      headers: { "User-Agent": UA, Accept: "application/json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function bucket(
  key: string,
  label: string,
  data?: StatsBucket,
): ChessTimeControl | null {
  if (!data?.last?.rating && !data?.best?.rating) return null;
  return {
    key,
    label,
    last: data.last?.rating,
    best: data.best?.rating,
    win: data.record?.win,
    loss: data.record?.loss,
    draw: data.record?.draw,
  };
}

export async function getChessPulse(): Promise<ChessPulseData> {
  const username = profile.chessUsername;
  const fallback: ChessPulseData = {
    username,
    url: profile.chessUrl,
    online: false,
    controls: [],
  };

  const [player, stats] = await Promise.all([
    chessFetch<PlayerResponse>(username),
    chessFetch<StatsResponse>(`${username}/stats`),
  ]);

  if (!player && !stats) return fallback;

  const controls = [
    bucket("rapid", "Rapid", stats?.chess_rapid),
    bucket("blitz", "Blitz", stats?.chess_blitz),
    bucket("bullet", "Bullet", stats?.chess_bullet),
    bucket("daily", "Daily", stats?.chess_daily),
  ].filter(Boolean) as ChessTimeControl[];

  const primary =
    controls.find((c) => c.key === "rapid") ??
    controls.find((c) => (c.win ?? 0) > 0) ??
    controls[0];

  return {
    username: player?.username ?? username,
    url: player?.url ?? profile.chessUrl,
    name: player?.name,
    avatar: player?.avatar,
    location: player?.location,
    joined: player?.joined,
    online: Boolean(stats),
    controls,
    tacticsHigh: stats?.tactics?.highest?.rating,
    primary,
  };
}
