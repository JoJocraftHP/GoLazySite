import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { FEATURED, GAMES, GROUPS, OWN_GAMES, TEAM } from "../src/lib/data.ts";
import { formatNumber, likedPercent, playerLine } from "../src/lib/format.ts";
import { gamePicture, savedMembers, savedStat, TOTAL_PLAYS } from "../src/lib/numbers.ts";
import { PAGES } from "../src/lib/pages.ts";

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

test("every game has its own address, its pictures and saved numbers", () => {
  assert.equal(new Set(GAMES.map((game) => game.slug)).size, GAMES.length);
  assert.equal(new Set(GAMES.map((game) => game.universeId)).size, GAMES.length);

  for (const game of GAMES) {
    for (const kind of ["192.webp", "384.webp", "wide.webp", "share.jpg"]) {
      assert.ok(existsSync(inPublic(gamePicture(game.slug, kind))), `${game.slug} ${kind}`);
    }

    assert.ok(savedStat(game.universeId)?.visits > 0, `${game.slug} has saved plays`);
    assert.match(game.released, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("every person and group has a picture, every group a member count", () => {
  for (const person of TEAM) {
    assert.ok(existsSync(inPublic(`/assets/people/${person.userId}.webp`)), person.name);
  }

  for (const group of GROUPS) {
    assert.ok(existsSync(inPublic(`/assets/groups/${group.id}.webp`)), group.name);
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

test("search engines find every page and both sitemaps", () => {
  const paths = PAGES.map((page) => page.path);

  for (const path of ["/", "/games", "/values", "/privacy", ...GAMES.map((game) => `/games/${game.slug}`)]) {
    assert.ok(paths.includes(path), path);
  }

  const robots = readFileSync(inPublic("/robots.txt"), "utf8");
  assert.match(robots, /^Sitemap: https:\/\/www\.golazy\.net\/sitemap\.xml$/m);
  assert.match(robots, /^Sitemap: https:\/\/www\.golazy\.net\/values\/sitemap\.xml$/m);
  assert.ok(!paths.some((path) => path.startsWith("/team") || path.startsWith("/hq")));
});
