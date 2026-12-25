"use client";

import { useGameStats } from "@/hooks/useGameStats";
import { formatNumber, likedPercent } from "@/lib/format";
import type { SavedStat } from "@/lib/numbers";

export default function GameFacts({
  universeId,
  saved,
  released,
}: {
  universeId: string;
  saved: SavedStat | null;
  released: string;
}) {
  const live = useGameStats().get(universeId);
  const liked = likedPercent(live?.upVotes ?? saved?.upVotes ?? null, live?.downVotes ?? saved?.downVotes ?? null);
  const facts = [
    { label: "Plays", value: formatNumber(live?.visits ?? saved?.visits) },
    { label: "Most players at once", value: formatNumber(live?.peakPlaying ?? saved?.peakPlaying) },
    { label: "Favorites", value: formatNumber(live?.favoritedCount ?? saved?.favoritedCount) },
    { label: "Liked it", value: liked === null ? "–" : `${liked}%` },
    { label: "Released", value: released },
  ];

  return (
    <dl className="facts">
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
