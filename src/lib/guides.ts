/**
 * What the game pages say beyond the one sentence. Everything here comes from the game's own description, genre and
 * server size on Roblox (games.roblox.com/v1/games), read on 2026-12-25. Say less rather than guess.
 */
export interface Guide {
  /** Finishes the sentence "… is a". */
  kind: string;
  /** Most players on one server. */
  server: number;
  /** What you do, in order. */
  steps: string[];
  /** What sets it apart. */
  special: string;
}

export const GUIDES: Record<string, Guide> = {
  "deep-fishing": {
    kind: "fishing simulator",
    server: 16,
    steps: [
      "Hold to get ready, then let go to cast your rod.",
      "Reach the water and the fishing starts. One cast can bring up several fish.",
      "Sell your fish, upgrade your Strength and cast even farther.",
    ],
    special:
      "Distance is what counts. The farther you throw, the more waters you reach, and new waters hold rarer fish. You can also trade pets, skins and relics with other players.",
  },
  "squishy-dumpling-duel": {
    kind: "party game",
    server: 24,
    steps: [
      "Face one other player, with nine boxes to choose from.",
      "One box hides a glitter dumpling. Pick a box and look inside.",
      "Find it before the other player does and you win.",
    ],
    special: "It's always one against one, with nine boxes and a single glitter dumpling. You know the rules after one look, and quick picks count.",
  },
  "crush-for-brainrots": {
    kind: "tycoon",
    server: 6,
    steps: [
      "Crush crates to unlock Brainrots, the characters you collect.",
      "Let your Brainrots earn cash for you.",
      "Upgrade your Crusher. It crushes faster and gives you more luck.",
    ],
    special: "Your Crusher does two jobs: every upgrade makes it faster and luckier, so rare Brainrots come within reach. The cash keeps coming while you're offline.",
  },
  "jetpack-training": {
    kind: "racing simulator",
    server: 10,
    steps: [
      "Train to get Power.",
      "Race the others to earn Wins.",
      "Spend your Wins on stronger jetpacks, and open eggs to get pets.",
    ],
    special: "Wins are the money here: you buy better jetpacks with races you've won. Members of our Roblox group get a 20% Power bonus.",
  },
  "crush-walls-for-brainrots": {
    kind: "tycoon",
    server: 5,
    steps: [
      "Punch through the big walls to get farther.",
      "Collect Brainrots. They earn cash for you.",
      "Upgrade your Brainrots for more cash, and your base for more places to put them.",
    ],
    special: "You move forward by breaking what's in your way, one wall after the other. Your Brainrots keep earning cash while you're offline.",
  },
  "lift-a-pet": {
    kind: "lifting simulator",
    server: 10,
    steps: [
      "Train to get Strength.",
      "Lift pets and collect Wins.",
      "Open eggs to get pets of your own.",
    ],
    special: "Here you lift the pets instead of weights. Members of our Roblox group get a 20% Strength bonus.",
  },
  "floor-is-lava-for-brainrots": {
    kind: "tycoon",
    server: 5,
    steps: [
      "Run out and grab Brainrots.",
      "Jump from platform to platform when the floor turns into lava.",
      "Bring your Brainrots back to your base, where they earn cash.",
    ],
    special: "It's the floor is lava game with something to lose: you have to carry your Brainrots home. Treadmills train your speed for the next run.",
  },
  "monster-training": {
    kind: "racing simulator",
    server: 10,
    steps: [
      "Train to get Power.",
      "Race the others to earn Wins.",
      "Spend your Wins on stronger monsters, and open eggs to get pets.",
    ],
    special: "It's a race with monsters, and you buy the stronger ones with races you've won. Members of our Roblox group get a 20% Power bonus.",
  },
  "escape-color-block-for-brainrots": {
    kind: "tycoon",
    server: 5,
    steps: [
      "Get to the right color in time, or you fall.",
      "Collect Brainrots and race back to your base.",
      "Upgrade your Brainrots for more cash, and your base for more places to put them.",
    ],
    special: "A color game and a collection in one: getting the color right keeps you in, getting home makes it count. Treadmills train your speed.",
  },
  "double-jump-for-brainrots": {
    kind: "tycoon",
    server: 5,
    steps: [
      "Jump up into the sky and look for islands.",
      "Grab the Brainrots you find there. The rarest ones are high up.",
      "Spend your cash on more double jumps, and upgrade your base for more storage.",
    ],
    special: "Everything goes up: with every extra double jump you get higher. Your Brainrots keep earning cash while you're offline.",
  },
  "1-health-for-brainrots": {
    kind: "tycoon",
    server: 5,
    steps: [
      "Upgrade your health to grow stronger and open new areas.",
      "Upgrade your Brainrots. They earn more health for you, faster.",
      "Upgrade your base for more places to put them.",
    ],
    special: "In most tycoons you save up money. Here you save up health, and your Brainrots keep earning it while you're offline.",
  },
  "guess-the-path-for-brainrots": {
    kind: "tycoon",
    server: 5,
    steps: [
      "Look at the paths and choose one quickly.",
      "Collect Brainrots along the way. One wrong step and you're out.",
      "Get back in time. At your base, your Brainrots earn cash.",
    ],
    special: "Your head matters as much as your feet: you have to choose the right path before time runs out. Treadmills train your speed.",
  },
  "hungry-animals": {
    kind: "tycoon",
    server: 5,
    steps: [
      "Grow food in your garden.",
      "Shoot the food at animals to collect them.",
      "Your animals earn cash. Use it to unlock better crops and find rarer animals.",
    ],
    special: "You don't catch animals, you feed them, and the food comes out of your own garden.",
  },
};
