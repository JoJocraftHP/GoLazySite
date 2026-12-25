import { GAMES } from "./data.ts";
import { SNAPSHOT_DAY } from "./numbers.ts";

export const SITE_URL = "https://www.golazy.net";

/** Every address a search engine should know here. Values lists its own items in /values/sitemap.xml. */
export const PAGES: { path: string; changed: string }[] = [
  { path: "/", changed: SNAPSHOT_DAY },
  { path: "/games", changed: SNAPSHOT_DAY },
  ...GAMES.map((game) => ({ path: `/games/${game.slug}`, changed: SNAPSHOT_DAY })),
  { path: "/sponsors", changed: SNAPSHOT_DAY },
  { path: "/values", changed: SNAPSHOT_DAY },
  { path: "/privacy", changed: "2026-12-25" },
];
