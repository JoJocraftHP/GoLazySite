import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { GAMES, GROUPS, TEAM } from "../src/lib/data.ts";

const OUT = new URL("../public/assets/games/", import.meta.url).pathname;
const FACES = new URL("../public/assets/people/", import.meta.url).pathname;
const BADGES = new URL("../public/assets/groups/", import.meta.url).pathname;
const SNAPSHOT = new URL("../src/lib/snapshot.json", import.meta.url).pathname;
const STATS = "https://livestatsupdate.jojocrafthdyt.workers.dev";
const THUMBS = "https://thumbnails.roproxy.com/v1";
const ids = GAMES.map((game) => game.universeId).join(",");

async function json(url) {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`${res.status} ${url}`);
  }

  return res.json();
}

async function picture(url) {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`${res.status} ${url}`);
  }

  return Buffer.from(await res.arrayBuffer());
}

async function pictures() {
  await mkdir(OUT, { recursive: true });
  const icons = await json(`${THUMBS}/games/icons?universeIds=${ids}&size=512x512&format=Png&isCircular=false`);
  const wides = await json(`${THUMBS}/games/multiget/thumbnails?universeIds=${ids}&countPerUniverse=1&size=768x432&format=Png`);

  for (const game of GAMES) {
    const icon = icons.data.find((x) => String(x.targetId) === game.universeId)?.imageUrl;
    const wide = wides.data.find((x) => String(x.universeId) === game.universeId)?.thumbnails?.[0]?.imageUrl;

    if (icon) {
      const source = await picture(icon);
      await sharp(source).resize(192, 192).webp({ quality: 80 }).toFile(`${OUT}${game.slug}-192.webp`);
      await sharp(source).resize(384, 384).webp({ quality: 78 }).toFile(`${OUT}${game.slug}-384.webp`);
    }

    if (wide) {
      const source = await picture(wide);
      await sharp(source).webp({ quality: 80 }).toFile(`${OUT}${game.slug}-wide.webp`);
      await sharp(source).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82, mozjpeg: true }).toFile(`${OUT}${game.slug}-share.jpg`);
    }

    console.log(game.slug, icon ? "icon" : "NO ICON", wide ? "wide" : "NO WIDE");
  }
}

async function faces() {
  const people = TEAM.map((person) => person.userId).join(",");
  const groups = GROUPS.map((group) => group.id).join(",");
  const heads = await json(`${THUMBS}/users/avatar-headshot?userIds=${people}&size=150x150&format=Png`);
  const badges = await json(`${THUMBS}/groups/icons?groupIds=${groups}&size=150x150&format=Png`);
  await mkdir(FACES, { recursive: true });
  await mkdir(BADGES, { recursive: true });

  for (const [folder, answer] of [[FACES, heads], [BADGES, badges]]) {
    for (const item of answer.data) {
      if (item.state === "Completed") {
        await sharp(await picture(item.imageUrl)).resize(112, 112).webp({ quality: 82 }).toFile(`${folder}${item.targetId}.webp`);
      }
    }
  }
}

async function numbers() {
  const stats = await json(`${STATS}?endpoint=games&ids=${ids}`);
  const games = {};
  const groups = {};

  for (const game of stats.data) {
    games[game.id] = {
      visits: game.visits,
      favoritedCount: game.favoritedCount,
      peakPlaying: game.peakPlaying,
      upVotes: game.upVotes,
      downVotes: game.downVotes,
    };
  }

  for (const group of GROUPS) {
    const answer = await json(`${STATS}?endpoint=group&groupId=${group.id}`).catch(() => null);

    if (typeof answer?.memberCount === "number") {
      groups[group.id] = answer.memberCount;
    }
  }

  if (Object.keys(games).length !== GAMES.length || Object.keys(groups).length !== GROUPS.length) {
    throw new Error("Some numbers are missing, so the old snapshot stays");
  }

  await writeFile(SNAPSHOT, `${JSON.stringify({ day: new Date().toISOString().slice(0, 10), games, groups }, null, 2)}\n`);
}

const results = await Promise.allSettled([pictures(), faces(), numbers()]);

for (const result of results) {
  if (result.status === "rejected") {
    console.error(result.reason);
    process.exitCode = 1;
  }
}
