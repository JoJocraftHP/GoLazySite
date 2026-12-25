"use client";

import { useGameStats } from "@/hooks/useGameStats";
import { playerLine } from "@/lib/format";

/** The live player count of one game, or its record until the live number is there. */
export default function PlayerTag({ universeId, peak }: { universeId: string; peak: number | null }) {
  const stat = useGameStats().get(universeId);
  const line = playerLine(stat?.playing, stat?.peakPlaying ?? peak);

  if (!line) {
    return null;
  }

  return (
    <span className={line.live ? "tag tag--live" : "tag"}>
      <span className="tag__text" key={line.live ? "live" : "record"}>
        {line.text}
      </span>
    </span>
  );
}
