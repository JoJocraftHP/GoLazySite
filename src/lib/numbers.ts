import snapshot from "./snapshot.json" with { type: "json" };
import { GROUPS, OWN_GAMES, type Game } from "./data.ts";

/**
 * Numbers written into the page itself, so it's complete before the live ones arrive and stays complete when they
 * don't. `npm run refresh` updates them. There is no player count here: an old "playing now" would be untrue.
 */
export interface SavedStat {
  visits: number;
  favoritedCount: number;
  peakPlaying: number;
  upVotes: number;
  downVotes: number;
}

export const SNAPSHOT_DAY: string = snapshot.day;

const games = snapshot.games as Record<string, SavedStat>;
const groups = snapshot.groups as Record<string, number>;

export function savedStat(universeId: string): SavedStat | null {
  return games[universeId] ?? null;
}

export function savedMembers(groupId: string): number | null {
  return groups[groupId] ?? null;
}

export const TOTAL_PLAYS = OWN_GAMES.reduce((sum, game) => sum + (savedStat(game.universeId)?.visits ?? 0), 0);

/** /games also lists games of another group, so the total says what it counts. */
export const PLAYS_LABEL = `plays in the ${OWN_GAMES.length} games of our own groups`;

export const TOTAL_MEMBERS = GROUPS.reduce((sum, group) => sum + (savedMembers(group.id) ?? 0), 0);

/** Our own games with the most players at once, best first. */
export function busiest(count = OWN_GAMES.length): Game[] {
  const record = (game: Game) => savedStat(game.universeId)?.peakPlaying ?? 0;

  return [...OWN_GAMES].sort((a, b) => record(b) - record(a)).slice(0, count);
}

/** Pictures are cached for a year, so the address changes with the day they were fetched. */
export function portrait(of: "people" | "groups", id: string): string {
  return `/assets/${of}/${id}.webp?v=${snapshot.day}`;
}

export function gamePicture(slug: string, kind: "384.webp" | "wide.webp" | "share.jpg"): string {
  return `/assets/games/${slug}-${kind}?v=${snapshot.day}`;
}
