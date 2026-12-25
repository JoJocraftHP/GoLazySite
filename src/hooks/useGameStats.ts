"use client";

import { useMemo } from "react";
import useSWR from "swr";
import { GAMES } from "@/lib/data";

const WORKER_URL = "https://livestatsupdate.jojocrafthdyt.workers.dev";
const ROPROXY_GAMES = "https://games.roproxy.com/v1";
const IDS = GAMES.map((game) => game.universeId).join(",");

export interface GameStat {
  id: number;
  playing: number | null;
  visits: number | null;
  favoritedCount: number | null;
  peakPlaying: number | null;
  upVotes: number | null;
  downVotes: number | null;
}

async function fromWorker(): Promise<GameStat[]> {
  const res = await fetch(`${WORKER_URL}?endpoint=games&ids=${encodeURIComponent(IDS)}`, { cache: "no-store" });

  if (!res.ok) {
    throw new Error(`Worker HTTP ${res.status}`);
  }

  const answer = await res.json();

  if (!answer?.ok || !Array.isArray(answer.data) || answer.data.length === 0) {
    throw new Error("Worker: no game data");
  }

  return answer.data;
}

async function fromRoProxy(): Promise<GameStat[]> {
  const res = await fetch(`${ROPROXY_GAMES}/games?universeIds=${encodeURIComponent(IDS)}`, { cache: "no-store" });

  if (!res.ok) {
    throw new Error(`RoProxy HTTP ${res.status}`);
  }

  const answer = await res.json();

  if (!Array.isArray(answer?.data) || answer.data.length === 0) {
    throw new Error("RoProxy: no game data");
  }

  return answer.data.map((game: Partial<GameStat> & { id: number }) => ({
    id: game.id,
    playing: game.playing ?? null,
    visits: game.visits ?? null,
    favoritedCount: game.favoritedCount ?? null,
    peakPlaying: null,
    upVotes: null,
    downVotes: null,
  }));
}

async function load(): Promise<GameStat[]> {
  try {
    return await fromWorker();
  } catch {
    return fromRoProxy();
  }
}

/** Live numbers by universe id. Empty until the first answer, and it stays empty when both sources fail. */
export function useGameStats(): Map<string, GameStat> {
  const { data } = useSWR<GameStat[]>("game-stats", load, {
    keepPreviousData: true,
    refreshInterval: 60_000,
    dedupingInterval: 30_000,
    errorRetryCount: 5,
    errorRetryInterval: 4_000,
  });

  return useMemo(() => new Map((data ?? []).map((game) => [String(game.id), game])), [data]);
}
