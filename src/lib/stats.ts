export interface GameStat {
  id: number;
  playing: number | null;
  visits: number | null;
  favoritedCount: number | null;
  peakPlaying: number | null;
  upVotes: number | null;
  downVotes: number | null;
}

const number = (value: unknown): number | null => (typeof value === "number" && Number.isFinite(value) ? value : null);

/** A total that can't honestly be zero: the source sends 0 when Roblox told it nothing. */
const total = (value: unknown): number | null => number(value) || null;

/** Games out of a statistics answer, whatever it looks like. Throws when there is none in it. */
export function readStats(data: unknown): GameStat[] {
  const games = (Array.isArray(data) ? data : []).filter((game) => number(game?.id) !== null);

  if (games.length === 0) {
    throw new Error("Statistics: no game data");
  }

  return games.map((game) => ({
    id: game.id,
    playing: number(game.playing),
    visits: total(game.visits),
    favoritedCount: total(game.favoritedCount),
    peakPlaying: total(game.peakPlaying),
    upVotes: number(game.upVotes),
    downVotes: number(game.downVotes),
  }));
}

/** Gives up after `ms`. AbortSignal.timeout is missing in older Safari. */
export function within(ms: number): AbortSignal {
  const control = new AbortController();
  setTimeout(() => control.abort(), ms);
  return control.signal;
}
