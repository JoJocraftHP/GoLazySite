export type Studio = "LazyGames" | "ActiveGames" | "CrashSmash" | "BeyondActive";

export interface Game {
  title: string;
  slug: string;
  universeId: string;
  url: string;
  /** The Roblox group that owns the game. */
  studio: Studio;
  /** Shown on the game page and used as its meta description. */
  description: string;
  /** Roblox creation date, ISO yyyy-mm-dd. Drives the NEW badge. */
  released: string;
}

/** A game counts as new for this many days after release. */
export const NEW_GAME_DAYS = 60;

export interface Group {
  id: string;
  /** Exactly as the group is called on Roblox. */
  name: string;
  url: string;
  /** What players know it for. */
  home: string;
}

export interface TeamMember {
  name: string;
  role: string;
  userId: string;
}

export const GAMES: Game[] = [
  {
    title: "Deep Fishing",
    slug: "deep-fishing",
    universeId: "10526853622",
    url: "https://www.roblox.com/games/132239307080610/Deep-Fishing",
    studio: "LazyGames",
    description:
      "Cast as far as you can and reel in tons of fish. Upgrade your Strength to reach new waters, catch several fish per cast and sell your haul.",
    released: "2026-07-18",
  },
  {
    title: "Squishy Dumpling Duel",
    slug: "squishy-dumpling-duel",
    universeId: "10096982704",
    url: "https://www.roblox.com/games/75555951777956/Squishy-Dumpling-Duel",
    studio: "CrashSmash",
    description:
      "Duel an opponent across nine boxes hiding one glitter dumpling. Find it first to win the round. Pick fast and pick smart.",
    released: "2026-04-29",
  },
  {
    title: "Crush for Brainrots",
    slug: "crush-for-brainrots",
    universeId: "8357236286",
    url: "https://www.roblox.com/games/117579798602171/Crush-for-Brainrots",
    studio: "ActiveGames",
    description:
      "Crush crates to unlock Brainrots, upgrade your Crusher for more speed and luck, and collect the rarest Brainrots in the game.",
    released: "2025-08-05",
  },
  {
    title: "Jetpack Training",
    slug: "jetpack-training",
    universeId: "7017269091",
    url: "https://www.roblox.com/games/95557214969049",
    studio: "LazyGames",
    description:
      "Train your Power, race other players for Wins, and spend them on overpowered jetpacks. Open eggs to collect pets along the way.",
    released: "2025-01-01",
  },
  {
    title: "Crush Walls for Brainrots",
    slug: "crush-walls-for-brainrots",
    universeId: "9697689575",
    url: "https://www.roblox.com/games/108971149268278/Crush-Walls-for-Brainrots",
    studio: "ActiveGames",
    description:
      "Punch through massive walls to progress, upgrade your Brainrots to earn more cash and expand your base for bigger rewards.",
    released: "2026-02-08",
  },
  {
    title: "Lift a Pet",
    slug: "lift-a-pet",
    universeId: "5792683386",
    url: "https://www.roblox.com/games/16858182871",
    studio: "LazyGames",
    description:
      "Build Strength to lift heavier pets, open eggs and stack up Wins in this pet lifting simulator, with free gifts every few minutes.",
    released: "2024-03-24",
  },
  {
    title: "Floor is Lava for Brainrots",
    slug: "floor-is-lava-for-brainrots",
    universeId: "9564163170",
    url: "https://www.roblox.com/games/128909126739170/Floor-is-Lava-for-Brainrots",
    studio: "BeyondActive",
    description:
      "Run fast and collect Brainrots before the floor turns to lava. Jump between platforms, upgrade your base and grow the rarest collection on the server.",
    released: "2026-01-15",
  },
  {
    title: "Monster Training",
    slug: "monster-training",
    universeId: "7676176341",
    url: "https://www.roblox.com/games/78263156263540",
    studio: "LazyGames",
    description:
      "Build Power, race for Wins and unlock overpowered monsters. Open eggs to collect pets and climb your way up the leaderboard.",
    released: "2025-05-10",
  },
  {
    title: "Escape Color Block for Brainrots",
    slug: "escape-color-block-for-brainrots",
    universeId: "9697706765",
    url: "https://www.roblox.com/games/82425850234122/Escape-Color-Block-for-Brainrots",
    studio: "BeyondActive",
    description:
      "Match the right colour or fall through the floor. Collect Brainrots, race them back to your base and upgrade for bigger earnings.",
    released: "2026-02-08",
  },
  {
    title: "Double Jump for Brainrots",
    slug: "double-jump-for-brainrots",
    universeId: "9701551380",
    url: "https://www.roblox.com/games/96872770738990",
    studio: "BeyondActive",
    description:
      "Double jump your way into the sky, discover floating islands and grab the rarest Brainrot spawns before anyone else reaches them.",
    released: "2026-02-09",
  },
  {
    title: "+1 Health for Brainrots",
    slug: "1-health-for-brainrots",
    universeId: "10078651002",
    url: "https://www.roblox.com/games/136709177643541/1-Health-for-Brainrots",
    studio: "ActiveGames",
    description:
      "Upgrade your health to unlock new areas and grow stronger. Your Brainrots keep earning health for you even while you are offline.",
    released: "2026-04-24",
  },
  {
    title: "Guess the Path for Brainrots",
    slug: "guess-the-path-for-brainrots",
    universeId: "9697705202",
    url: "https://www.roblox.com/games/113500276693848",
    studio: "BeyondActive",
    description:
      "Think fast and pick the right path. One wrong step and you are out. Collect Brainrots and trust your instincts to survive each round.",
    released: "2026-02-08",
  },
  {
    title: "Launch Food For Animals",
    slug: "hungry-animals",
    universeId: "8827308630",
    url: "https://www.roblox.com/games/117215991955643/Launch-Food-For-Animals",
    studio: "ActiveGames",
    description:
      "Grow food in your garden and shoot it at animals to collect them. Your animals earn cash while you unlock rarer crops and species.",
    released: "2025-09-28",
  },
];

/** The game the home page is about. */
export const FEATURED = GAMES[0];

/** Games owned by our own groups. The totals on the site count only these. */
export const OWN_GAMES = GAMES.filter((game) => game.studio !== "BeyondActive");

export const GROUPS: Group[] = [
  {
    id: "12416224",
    name: "CrashSmash",
    url: "https://www.roblox.com/communities/12416224/CrashSmash",
    home: "Squishy Dumpling Duel",
  },
  {
    id: "35868694",
    name: "ActiveGameStudios",
    url: "https://www.roblox.com/communities/35868694/ActiveGameStudios",
    home: "Crush for Brainrots",
  },
  {
    id: "34744238",
    name: "LazyGames.",
    url: "https://www.roblox.com/communities/34744238/LazyGames",
    home: "Deep Fishing",
  },
  {
    id: "33472368",
    name: "LazyGameStudios",
    url: "https://www.roblox.com/communities/33472368/LazyGameStudios",
    home: "Jetpack Training, Lift a Pet",
  },
];

/** People you can meet, in the order they are shown. */
export const TEAM: TeamMember[] = [
  { name: "JoJocraftHP", role: "Founder", userId: "214865113" },
  { name: "mitex", role: "Co-founder, scripting", userId: "271040226" },
  { name: "Lumpi", role: "Lead builder and modeler", userId: "1441090007" },
  { name: "EpictoCraft", role: "Builder", userId: "1841149124" },
  { name: "JustaDev", role: "Management", userId: "2237059307" },
  { name: "katie", role: "Community manager", userId: "247630320" },
  { name: "Mupfel_HD12", role: "Community manager", userId: "813898095" },
];

export const DISCORD_URL = "https://discord.gg/UnhZDUH93X";
export const X_URL = "https://x.com/GoLazyStudios";
export const VALUES_URL = "/values";
/** Roblox's own page for parents: chat, spending and screen time. */
export const PARENTS_URL = "https://about.roblox.com/parental-controls";
export const TOOLS_URL = "https://tools.golazy.net";

/** Shown to brands and sponsors on the home page. While it is empty, the page points them to Discord. */
export const BUSINESS_EMAIL = "";
