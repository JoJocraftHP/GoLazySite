import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CopyText from "@/components/CopyText";
import Shore from "@/components/Shore";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { BUSINESS_EMAIL, DISCORD_URL, type Game } from "@/lib/data";
import { formatNumber, likedPercent } from "@/lib/format";
import { busiest, gamePicture, PLAYS_LABEL, savedStat, SNAPSHOT_DAY, TOTAL_MEMBERS, TOTAL_PLAYS } from "@/lib/numbers";

const DESCRIPTION =
  "For brands and sponsors: how many people play the Roblox games by GoLazy, which games fit, and how to reach the studio.";
const SHARE = { url: gamePicture("deep-fishing", "share.jpg"), width: 1200, height: 630, alt: "Deep Fishing" };

export const metadata: Metadata = {
  title: "For brands and sponsors",
  description: DESCRIPTION,
  alternates: { canonical: "/sponsors" },
  openGraph: {
    title: "For brands and sponsors | GoLazy",
    description: DESCRIPTION,
    url: "/sponsors",
    type: "website",
    siteName: "GoLazy",
    images: [SHARE],
  },
  twitter: { card: "summary_large_image", title: "For brands and sponsors | GoLazy", description: DESCRIPTION, images: [SHARE] },
};

const MESSAGE = `Hi JoJocraftHP, I'm [name] from [company].
We'd like to work with you on [game].
Our idea: [one or two sentences]
When we'd like to start: [month]`;

const DAY = new Date(`${SNAPSHOT_DAY}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function SponsorsPage() {
  const games = busiest(6);

  return (
    <>
      <SiteHeader />
      <Shore cast="sponsors" />
      <main id="main" className="page wrap">
        <div className="sponsor">
          <div className="sponsor__about">
            <h1>For brands and sponsors</h1>
            <dl className="totals totals--page">
              <div>
                <dt>{PLAYS_LABEL}</dt>
                <dd>{formatNumber(TOTAL_PLAYS)}</dd>
              </div>
              <div>
                <dt>members in those groups</dt>
                <dd>{formatNumber(TOTAL_MEMBERS)}</dd>
              </div>
            </dl>
          </div>
          <section id="contact" className="sponsor__contact" aria-labelledby="contact-title">
            <Contact />
            <a href={DISCORD_URL} className="more sponsor__players">
              Playing? Get help on Discord
            </a>
          </section>
        </div>

        <section className="section" aria-labelledby="records-title">
          <h2 id="records-title">Most players at once</h2>
          <ul className="records">
            {games.slice(0, 3).map((game, index) => (
              <Record key={game.slug} game={game} wide={index === 0} />
            ))}
          </ul>
          <ul className="runners">
            {games.slice(3).map((game) => (
              <Record key={game.slug} game={game} />
            ))}
          </ul>
          <div className="records__foot">
            <p className="soft">Plays and likes are from Roblox, records are our own count. As of {DAY}.</p>
            <Link href="/games" className="more">
              All our games
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function Record({ game, wide = false }: { game: Game; wide?: boolean }) {
  const stat = savedStat(game.universeId);
  const liked = stat ? likedPercent(stat.upVotes, stat.downVotes) : null;

  return (
    <li>
      <Link href={`/games/${game.slug}`}>
        <Image
          src={gamePicture(game.slug, wide ? "wide.webp" : "384.webp")}
          alt=""
          width={wide ? 768 : 384}
          height={wide ? 432 : 384}
          loading="lazy"
        />
        <strong>{formatNumber(stat?.peakPlaying)}</strong>
        <span>{game.title}</span>
        <small>
          {formatNumber(stat?.visits)} plays{liked !== null && `, ${liked}% liked it`}
        </small>
      </Link>
    </li>
  );
}

function Contact() {
  if (BUSINESS_EMAIL) {
    return (
      <>
        <h2 id="contact-title">Write to us</h2>
        <p className="soft">Tell us what you have in mind and which game you mean.</p>
        <div className="contact__links">
          <a href={`mailto:${BUSINESS_EMAIL}`} className="button button--main">
            {BUSINESS_EMAIL}
          </a>
          <CopyText text={MESSAGE} label="Copy a message to fill in" />
        </div>
      </>
    );
  }

  return (
    <>
      <h2 id="contact-title">Write to our founder</h2>
      <ol className="steps">
        <li>Join our Discord server, called LazyGames. An account there is free.</li>
        <li>Search it for JoJocraftHP and open a direct message.</li>
        <li>Say who you are, which game you mean and what you have in mind.</li>
      </ol>
      <div className="contact__links">
        <a href={DISCORD_URL} className="button button--main">
          Open our Discord
        </a>
        <CopyText text={MESSAGE} label="Copy a message to fill in" />
      </div>
    </>
  );
}
