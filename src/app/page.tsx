import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import CopyText from "@/components/CopyText";
import DeepScene from "@/components/DeepScene";
import GameTile from "@/components/GameTile";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {
  BUSINESS_EMAIL,
  DISCORD_URL,
  FEATURED,
  GAMES,
  GROUPS,
  OWN_GAMES,
  TEAM,
  TOOLS_URL,
  VALUES_URL,
  X_URL,
} from "@/lib/data";
import { formatNumber, likedPercent } from "@/lib/format";
import { busiest, gamePicture, portrait, savedMembers, savedStat, TOTAL_MEMBERS, TOTAL_PLAYS } from "@/lib/numbers";

const TOOL_LINKS = [
  { name: "DevEx calculator", path: "devex-calculator" },
  { name: "Gamepass price", path: "game-pass-calculator" },
  { name: "Icon countdown", path: "icon-countdown" },
  { name: "Thumbnail compare", path: "thumbnail-compare" },
  { name: "Image studio", path: "image-studio" },
  { name: "Roblox helpers", path: "roblox-utilities" },
];

const VALUE_ITEMS = [
  { file: "divine-king-skin", width: 127, height: 160 },
  { file: "aurora-phoenix", width: 160, height: 135 },
  { file: "storm-hydra", width: 127, height: 160 },
  { file: "inferno-dragon", width: 160, height: 120 },
  { file: "dragon-skin", width: 128, height: 160 },
];

const SPONSOR_MESSAGE = `Hi JoJocraftHP, I'm [name] from [company].
We'd like to work with you on [game].
Our idea: [one or two sentences]
When we'd like to start: [month]`;

export default function Home() {
  const stat = savedStat(FEATURED.universeId);
  const liked = stat ? likedPercent(stat.upVotes, stat.downVotes) : null;
  const more = OWN_GAMES.filter((game) => game !== FEATURED).slice(0, 6);
  const groups = [...GROUPS].sort((a, b) => (savedMembers(b.id) ?? 0) - (savedMembers(a.id) ?? 0));
  const most = savedMembers(groups[0].id) ?? 1;

  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__sky" aria-hidden="true" />
          <div className="hero__sea" aria-hidden="true" />
          <DeepScene game={FEATURED} peak={stat?.peakPlaying ?? null} />
          <div className="hero__text wrap">
            <h1 id="hero-title">
              <span className="hero__studio">GoLazy, the Roblox studio behind</span>{" "}
              <span className="hero__game">{FEATURED.title}</span>
            </h1>
            <p className="hero__line">Cast far, catch something huge, sell it and go deeper.</p>
            <div className="hero__actions">
              <a href={FEATURED.url} className="button button--main">
                Play on Roblox
              </a>
              <Link href={`/games/${FEATURED.slug}`} className="button button--quiet">
                About the game
              </Link>
            </div>
            {stat && (
              <p className="hero__facts">
                {formatNumber(stat.visits)} plays{liked !== null && `, ${liked}% liked it`}
              </p>
            )}
          </div>
        </section>

        <section className="section wrap" aria-labelledby="more-title">
          <div className="section__head">
            <h2 id="more-title">More of our games</h2>
            <Link href="/games" className="more">
              All {GAMES.length} games
            </Link>
          </div>
          <div className="tiles tiles--home">
            {more.map((game) => (
              <GameTile key={game.slug} game={game} line={`${formatNumber(savedStat(game.universeId)?.visits)} plays`} />
            ))}
          </div>
        </section>

        <section className="section wrap pair" aria-label="Values and tools">
          <a href={VALUES_URL} className="panel panel--values">
            <span className="panel__items" aria-hidden="true">
              {VALUE_ITEMS.map((item) => (
                <Image
                  key={item.file}
                  src={`/assets/values/${item.file}.webp`}
                  alt=""
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                />
              ))}
            </span>
            <span className="panel__title">Trading in Deep Fishing?</span>
            <span className="panel__line">See what every pet, skin and relic is worth, and check a trade before you accept it.</span>
            <span className="panel__go">Look up a value</span>
          </a>

          <div className="panel panel--tools">
            <h2 className="panel__title">Making a Roblox game?</h2>
            <p className="panel__line">The small tools we use ourselves. Free, no account needed.</p>
            <ul className="panel__links">
              {TOOL_LINKS.map((tool) => (
                <li key={tool.path}>
                  <a href={`${TOOLS_URL}/tools/${tool.path}`}>{tool.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="deep">
          <section className="wrap studio" aria-labelledby="studio-title">
            <div className="studio__about">
              <h2 id="studio-title">The people behind the games</h2>
              <p className="studio__text">
                GoLazy started in 2023, run by developers who have been building on Roblox since 2017. LazyGames, ActiveGames
                and CrashSmash are all us.
              </p>
              <dl className="totals">
                <div>
                  <dt>plays</dt>
                  <dd>{formatNumber(TOTAL_PLAYS)}</dd>
                </div>
                <div>
                  <dt>group members</dt>
                  <dd>{formatNumber(TOTAL_MEMBERS)}</dd>
                </div>
              </dl>
            </div>
            <ul className="people">
              {TEAM.map((person) => (
                <li key={person.userId}>
                  <a href={`https://www.roblox.com/users/${person.userId}/profile`}>
                    <Image src={portrait("people", person.userId)} alt="" width={72} height={72} loading="lazy" />
                    <span>
                      <strong>{person.name}</strong>
                      <small>{person.role}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="studio__groups">
              <h3 className="groups__title">Our Roblox groups</h3>
              <ul className="groups">
                {groups.map((group) => (
                  <li key={group.id} style={{ "--depth": (savedMembers(group.id) ?? 0) / most } as CSSProperties}>
                    <a href={group.url}>
                      <Image src={portrait("groups", group.id)} alt="" width={72} height={72} loading="lazy" />
                      <span className="groups__name">
                        <strong>{group.name}</strong>
                        <small>{group.home}</small>
                      </span>
                      <span className="groups__count">
                        {formatNumber(savedMembers(group.id))}
                        <small> members</small>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <div id="contact">
          <section className="section wrap sponsor" aria-labelledby="sponsor-title">
            <div>
              <h2 id="sponsor-title">Brand or sponsor?</h2>
              {BUSINESS_EMAIL ? (
                <>
                  <p className="soft">Tell us what you have in mind and which game you mean.</p>
                  <div className="contact__links">
                    <a href={`mailto:${BUSINESS_EMAIL}`} className="button button--main">
                      {BUSINESS_EMAIL}
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <p className="soft">Write to JoJocraftHP, our founder. We answer on Discord, so you need a free Discord account.</p>
                  <ol className="steps">
                    <li>The button opens an invite to our server, called LazyGames. Accept it.</li>
                    <li>Search the server for JoJocraftHP and open a direct message.</li>
                    <li>Say who you are, which game you mean and what you have in mind.</li>
                  </ol>
                  <div className="contact__links">
                    <a href={DISCORD_URL} className="button button--main">
                      Open our Discord
                    </a>
                    <CopyText text={SPONSOR_MESSAGE} label="Copy a message to fill in" />
                  </div>
                </>
              )}
            </div>
            <div>
              <h3 className="records__title">Most players at once</h3>
              <ul className="records">
                {busiest(3).map((game, index) => (
                  <li key={game.slug}>
                    <Image
                      src={gamePicture(game.slug, index === 0 ? "wide.webp" : "384.webp")}
                      alt=""
                      width={index === 0 ? 768 : 384}
                      height={index === 0 ? 432 : 384}
                      loading="lazy"
                    />
                    <strong>{formatNumber(savedStat(game.universeId)?.peakPlaying)}</strong>
                    <span>{game.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="section wrap players" aria-labelledby="players-title">
            <div>
              <h2 id="players-title">Playing our games?</h2>
              <p className="soft">Updates, giveaways and help are on Discord.</p>
            </div>
            <div className="contact__links">
              <a href={DISCORD_URL} className="button button--quiet">
                Join the Discord
              </a>
              <a href={X_URL} className="button button--quiet">
                Follow on X
              </a>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
