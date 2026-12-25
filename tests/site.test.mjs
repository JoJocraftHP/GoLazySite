import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { FEATURED, GAMES, GROUPS, OWN_GAMES, TEAM } from "../src/lib/data.ts";
import { formatNumber, gamePageTitle, likedPercent, playerLine } from "../src/lib/format.ts";
import { GUIDES } from "../src/lib/guides.ts";
import { busiest, gamePicture, portrait, PLAYS_LABEL, savedMembers, savedStat, TOTAL_PLAYS } from "../src/lib/numbers.ts";
import { PAGES } from "../src/lib/pages.ts";
import { TRAVEL } from "../src/lib/travel.ts";
import { readStats, within } from "../src/lib/stats.ts";

const inPublic = (path) => new URL(`../public${path.split("?")[0]}`, import.meta.url);

test("numbers read the same everywhere", () => {
  assert.equal(formatNumber(9_999), "9,999");
  assert.equal(formatNumber(12_345), "12.3K");
  assert.equal(formatNumber(20_000), "20K");
  assert.equal(formatNumber(999_960), "1M");
  assert.equal(formatNumber(39_776_216), "39.8M");
  assert.equal(formatNumber(1_200_000_000), "1.2B");
  assert.equal(formatNumber(0), "0");
});

test("an unknown number is a dash, never a zero", () => {
  assert.equal(formatNumber(null), "–");
  assert.equal(formatNumber(undefined), "–");
  assert.equal(formatNumber(Number.NaN), "–");
  assert.equal(likedPercent(0, 0), null);
  assert.equal(likedPercent(null, 3), null);
});

test("players: live when known, the record when quiet or unknown, nothing when neither is", () => {
  assert.deepEqual(playerLine(1_807, 37_451), { live: true, text: "1,807 playing now" });
  assert.deepEqual(playerLine(3, 12_918), { live: false, text: "Record: 12.9K at once" });
  assert.deepEqual(playerLine(null, 37_451), { live: false, text: "Record: 37.5K at once" });
  assert.equal(playerLine(null, null), null);
});

test("an odd statistics answer never breaks the page or shows a zero that is not true", () => {
  const good = { id: 7, playing: 0, visits: 1_200, favoritedCount: 30, peakPlaying: 90, upVotes: 4, downVotes: 0 };

  assert.deepEqual(readStats([null, "x", { playing: 5 }, good]), [good]);
  assert.deepEqual(readStats([{ id: 7, playing: "12", visits: 0, peakPlaying: 0 }]), [
    { id: 7, playing: null, visits: null, favoritedCount: null, peakPlaying: null, upVotes: null, downVotes: null },
  ]);
  assert.throws(() => readStats([null]), /no game data/);
  assert.throws(() => readStats({ error: "busy" }), /no game data/);
});

test("a source that never answers is given up", async () => {
  const signal = within(20);
  await new Promise((resolve) => signal.addEventListener("abort", resolve));
  assert.ok(signal.aborted);
});

test("every game has its own address, its pictures and saved numbers", () => {
  assert.equal(new Set(GAMES.map((game) => game.slug)).size, GAMES.length);
  assert.equal(new Set(GAMES.map((game) => game.universeId)).size, GAMES.length);

  for (const game of GAMES) {
    for (const kind of ["384.webp", "wide.webp", "share.jpg"]) {
      assert.ok(existsSync(inPublic(gamePicture(game.slug, kind))), `${game.slug} ${kind}`);
    }

    assert.ok(savedStat(game.universeId)?.visits > 0, `${game.slug} has saved plays`);
    assert.match(game.released, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("every person and group has a picture, every group a member count", () => {
  for (const person of TEAM) {
    assert.ok(existsSync(inPublic(portrait("people", person.userId))), person.name);
  }

  for (const group of GROUPS) {
    assert.ok(existsSync(inPublic(portrait("groups", group.id))), group.name);
    assert.ok(savedMembers(group.id) > 0, group.name);
  }
});

test("the home page shows our own games only and counts only those", () => {
  assert.equal(FEATURED.slug, "deep-fishing");
  assert.ok(OWN_GAMES.includes(FEATURED));
  assert.equal(OWN_GAMES.length, 9);
  assert.ok(OWN_GAMES.every((game) => game.studio !== "BeyondActive"));
  assert.ok(TOTAL_PLAYS < GAMES.reduce((sum, game) => sum + savedStat(game.universeId).visits, 0));
});

test("sponsors see our own games with the highest saved records, best first", () => {
  const top = busiest(3);
  const records = top.map((game) => savedStat(game.universeId).peakPlaying);

  assert.equal(top.length, 3);
  assert.ok(top.every((game) => OWN_GAMES.includes(game)));
  assert.deepEqual(records, [...records].sort((a, b) => b - a));
  assert.equal(records[0], Math.max(...OWN_GAMES.map((game) => savedStat(game.universeId).peakPlaying)));
});

test("the page for sponsors covers every own game, and says which games its total counts", () => {
  assert.equal(busiest().length, OWN_GAMES.length);
  assert.deepEqual(busiest().slice(0, 3), busiest(3));
  assert.equal(PLAYS_LABEL, `plays in the ${OWN_GAMES.length} games of our own groups`);
});

test("search engines find every page and both sitemaps", () => {
  const paths = PAGES.map((page) => page.path);

  for (const path of ["/", "/games", "/sponsors", "/values", "/privacy", ...GAMES.map((game) => `/games/${game.slug}`)]) {
    assert.ok(paths.includes(path), path);
  }

  const robots = readFileSync(inPublic("/robots.txt"), "utf8");
  assert.match(robots, /^Sitemap: https:\/\/www\.golazy\.net\/sitemap\.xml$/m);
  assert.match(robots, /^Sitemap: https:\/\/www\.golazy\.net\/values\/sitemap\.xml$/m);
  assert.ok(!paths.some((path) => path.startsWith("/team") || path.startsWith("/hq")));
});

test("the installed app says what the page says, and points at no missing file", () => {
  const manifest = JSON.parse(readFileSync(inPublic("/assets/branding/GoLazyFav/site.webmanifest"), "utf8"));
  assert.match(manifest.description, new RegExp(FEATURED.name));
  assert.doesNotMatch(manifest.description, /top-rated|Floor is Lava/);

  for (const icon of manifest.icons) {
    assert.ok(existsSync(inPublic(icon.src)), icon.src);
  }

  assert.doesNotMatch(readFileSync(new URL("../src/app/layout.tsx", import.meta.url), "utf8"), /browserconfig/);
});

test("every game says how to play it, in plain words", () => {
  assert.deepEqual(Object.keys(GUIDES).sort(), GAMES.map((game) => game.slug).sort());

  for (const [slug, guide] of Object.entries(GUIDES)) {
    assert.equal(guide.steps.length, 3, slug);
    assert.ok(guide.server > 1, slug);
    assert.doesNotMatch([guide.kind, guide.special, ...guide.steps].join(" "), /[!\u2014]|\p{Extended_Pictographic}/u, slug);
  }
});

test("the script for the travelling picture is valid JavaScript", () => {
  assert.doesNotThrow(() => new Function(TRAVEL));
});

test("a game page's title fits a search result, with the game and Roblox in it", () => {
  assert.equal(gamePageTitle("Deep Fishing"), "Deep Fishing on Roblox: how to play | GoLazy");
  assert.equal(gamePageTitle("Escape Color Block for Brainrots"), "Escape Color Block for Brainrots on Roblox: how to play");

  for (const game of GAMES) {
    const title = gamePageTitle(game.title);

    assert.ok(title.length <= 60, `${title} (${title.length})`);
    assert.ok(title.startsWith(`${game.title} on Roblox`), title);
  }
});
