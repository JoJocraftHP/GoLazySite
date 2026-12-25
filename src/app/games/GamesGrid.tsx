"use client";

import { useMemo } from "react";
import GameTile from "@/components/GameTile";
import { useGameStats } from "@/hooks/useGameStats";
import { useIsNewGame } from "@/hooks/useIsNewGame";
import { FEATURED, GAMES } from "@/lib/data";
import type { Game } from "@/lib/data";
import { formatNumber, QUIET_BELOW } from "@/lib/format";

/**
 * The game we're proudest of first and wide, then most plays first. The order comes from the saved numbers, so it
 * never changes under the reader's finger.
 */
export default function GamesGrid({ plays }: { plays: Record<string, number> }) {
  const stats = useGameStats();
  const games = useMemo(() => {
    const rest = GAMES.filter((game) => game !== FEATURED);

    return [FEATURED, ...rest.sort((a, b) => (plays[b.universeId] ?? 0) - (plays[a.universeId] ?? 0))];
  }, [plays]);

  return (
    <div className="tiles">
      {games.map((game, index) => (
        <GameTile
          key={game.slug}
          game={game}
          wide={index === 0}
          soon={index < 5}
          line={
            <GameLine
              game={game}
              plays={stats.get(game.universeId)?.visits ?? plays[game.universeId] ?? null}
              playing={stats.get(game.universeId)?.playing ?? null}
            />
          }
        />
      ))}
    </div>
  );
}

function GameLine({ game, plays, playing }: { game: Game; plays: number | null; playing: number | null }) {
  const isNew = useIsNewGame(game.released);

  return (
    <>
      {isNew && <b className="tile__new">New</b>}
      {formatNumber(plays)} plays
      {playing !== null && playing >= QUIET_BELOW && <span className="tile__live">{formatNumber(playing)} playing</span>}
    </>
  );
}
