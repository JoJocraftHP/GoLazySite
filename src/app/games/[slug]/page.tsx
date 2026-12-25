import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ForParents from "./ForParents";
import GameFacts from "./GameFacts";
import GameTile from "@/components/GameTile";
import PlayerTag from "@/components/PlayerTag";
import ShareButton from "@/components/ShareButton";
import Shore from "@/components/Shore";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { FEATURED, GAMES, OWN_GAMES, VALUES_URL } from "@/lib/data";
import { formatNumber, gamePageTitle } from "@/lib/format";
import { GUIDES } from "@/lib/guides";
import { gamePicture, savedStat } from "@/lib/numbers";

const SITE = "https://www.golazy.net";

export function generateStaticParams() {
  return GAMES.map((game) => ({ slug: game.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = GAMES.find((g) => g.slug === slug);

  if (!game) {
    return { title: "Game Not Found" };
  }

  const url = `${SITE}/games/${game.slug}`;
  const share = { url: gamePicture(game.slug, "share.jpg"), width: 1200, height: 630, alt: game.title };

  return {
    title: { absolute: gamePageTitle(game.title) },
    description: game.description,
    alternates: { canonical: `/games/${game.slug}` },
    openGraph: {
      title: `${game.title} | GoLazy`,
      description: game.description,
      url,
      type: "website",
      siteName: "GoLazy",
      images: [share],
    },
    twitter: {
      card: "summary_large_image",
      title: `${game.title} | GoLazy`,
      description: game.description,
      images: [share],
    },
  };
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = GAMES.find((g) => g.slug === slug);

  if (!game) {
    notFound();
  }

  const stat = savedStat(game.universeId);
  const guide = GUIDES[game.slug];
  const others = OWN_GAMES.filter((other) => other.slug !== game.slug).slice(0, 4);
  const released = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(game.released));

  const gameSchema = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.title,
    description: game.description,
    url: `${SITE}/games/${game.slug}`,
    sameAs: game.url,
    image: `${SITE}${gamePicture(game.slug, "share.jpg")}`,
    playMode: "MultiPlayer",
    genre: guide.kind,
    numberOfPlayers: { "@type": "QuantitativeValue", minValue: 1, maxValue: guide.server },
    gamePlatform: "Roblox",
    applicationCategory: "Game",
    operatingSystem: "Cross-platform",
    datePublished: game.released,
    publisher: { "@type": "Organization", name: "GoLazy" },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Games", item: `${SITE}/games` },
      {
        "@type": "ListItem",
        position: 3,
        name: game.title,
        item: `${SITE}/games/${game.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gameSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SiteHeader />
      <Shore cast="game" />
      <main id="main" className="page wrap">
        <article className="game">
          <div className="game__picture" data-game-picture="">
            <Image
              src={gamePicture(game.slug, "wide.webp")}
              alt={`${game.title} on Roblox`}
              width={768}
              height={432}
              priority
              fetchPriority="high"
            />
          </div>
          <div className="game__text">
            <h1>{game.title}</h1>
            <p>{game.description}</p>
            <div className="game__actions">
              <a href={game.url} className="button button--main">
                Play on Roblox
              </a>
              <ShareButton path={`/games/${game.slug}`} title={game.title} />
            </div>
            <PlayerTag universeId={game.universeId} peak={stat?.peakPlaying ?? null} />
          </div>
        </article>

        <GameFacts universeId={game.universeId} saved={stat} released={released} />

        <div className="guide">
          <section aria-labelledby="how-title">
            <h2 id="how-title">How to play</h2>
            <ol className="steps">
              {guide.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
          <section aria-labelledby="special-title">
            <h2 id="special-title">What makes it special</h2>
            <p>{guide.special}</p>
            <p>
              {game.title} is a free {guide.kind} on Roblox, with up to {guide.server} players on one server.
            </p>
          </section>
        </div>

        <ForParents />

        {game === FEATURED && (
          <a href={VALUES_URL} className="strip">
            <span>
              <strong>Trading in {game.title}?</strong> Look up what your pets, skins and relics are worth.
            </span>
            <span className="strip__go">Open values</span>
          </a>
        )}

        <section className="game__more" aria-labelledby="others-title">
          <div className="section__head">
            <h2 id="others-title">Play next</h2>
            <Link href="/games" className="more">
              All {GAMES.length} games
            </Link>
          </div>
          <div className="tiles tiles--four">
            {others.map((other) => (
              <GameTile key={other.slug} game={other} line={`${formatNumber(savedStat(other.universeId)?.visits)} plays`} />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
