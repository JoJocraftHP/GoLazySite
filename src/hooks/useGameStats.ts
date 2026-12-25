"use client";

import { useMemo } from "react";
import useSWR from "swr";
import { GAMES } from "@/lib/data";
import { readStats, within, type GameStat } from "@/lib/stats";

const WORKER_URL = "https://livestatsupdate.jojocrafthdyt.workers.dev";
const ROPROXY_GAMES = "https://games.roproxy.com/v1";
const PATIENCE_MS = 8_000;
const IDS = GAMES.map((game) => game.universeId).join(",");

async function ask(url: string): Promise<GameStat[]> {
  const res = await fetch(url, { cache: "no-store", signal: within(PATIENCE_MS) });

  if (!res.ok) {
    throw new Error(`Statistics: HTTP ${res.status}`);
  }

  return readStats((await res.json())?.data);
}

async function load(): Promise<GameStat[]> {
  try {
    return await ask(`${WORKER_URL}?endpoint=games&ids=${encodeURIComponent(IDS)}`);
  } catch {
    return ask(`${ROPROXY_GAMES}/games?universeIds=${encodeURIComponent(IDS)}`);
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
