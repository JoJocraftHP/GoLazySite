/** 9,999 in full, then 12.3K, 1.2M. An unknown number is a dash, never a zero. */
export function formatNumber(n: number | null | undefined): string {
  if (typeof n !== "number" || !Number.isFinite(n)) {
    return "–";
  }

  if (n < 10_000) {
    return Math.round(n).toLocaleString("en-US");
  }

  if (n < 999_950) {
    return `${trim(n / 1_000)}K`;
  }

  if (n < 999_950_000) {
    return `${trim(n / 1_000_000)}M`;
  }

  return `${trim(n / 1_000_000_000)}B`;
}

function trim(n: number): string {
  return n.toFixed(1).replace(/\.0$/, "");
}

/** Share of thumbs up, or null when nobody voted. */
export function likedPercent(up: number | null, down: number | null): number | null {
  if (up === null || down === null || up + down === 0) {
    return null;
  }

  return Math.round((up / (up + down)) * 100);
}

/** Under this many players the record says more than the moment. */
export const QUIET_BELOW = 50;

export interface PlayerLine {
  live: boolean;
  text: string;
}

/** What to write about players: the live count, or the record while it's unknown or quiet. */
export function playerLine(playing: number | null | undefined, peak: number | null | undefined): PlayerLine | null {
  if (typeof playing === "number" && (playing >= QUIET_BELOW || !peak)) {
    return { live: true, text: `${playing.toLocaleString("en-US")} playing now` };
  }

  if (typeof peak === "number" && peak > 0) {
    return { live: false, text: `Record: ${formatNumber(peak)} at once` };
  }

  return null;
}

/** Search results cut titles after about 60 characters, so our name only follows where it still fits. */
export function gamePageTitle(game: string): string {
  const title = `${game} on Roblox: how to play`;
  const named = `${title} | GoLazy`;

  return named.length <= 60 ? named : title;
}
