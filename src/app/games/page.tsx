import type { Metadata } from "next";
import GamesGrid from "./GamesGrid";
import Shore from "@/components/Shore";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { GAMES } from "@/lib/data";
import { gamePicture, savedStat } from "@/lib/numbers";

const DESCRIPTION =
  "Every Roblox game by GoLazy: Deep Fishing, Squishy Dumpling Duel, Crush for Brainrots, Jetpack Training and more, with live player counts.";
const SHARE = { url: gamePicture("deep-fishing", "share.jpg"), width: 1200, height: 630, alt: "Deep Fishing" };

export const metadata: Metadata = {
  title: "All our Roblox games",
  description: DESCRIPTION,
  alternates: { canonical: "/games" },
  openGraph: {
    title: "All our Roblox games | GoLazy",
    description: DESCRIPTION,
    url: "https://www.golazy.net/games",
    type: "website",
    siteName: "GoLazy",
    images: [SHARE],
  },
  twitter: { card: "summary_large_image", title: "All our Roblox games | GoLazy", description: DESCRIPTION, images: [SHARE] },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.golazy.net",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Games",
      item: "https://www.golazy.net/games",
    },
  ],
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "GoLazy Studios Roblox Games",
  numberOfItems: GAMES.length,
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  itemListElement: GAMES.map((g, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "VideoGame",
      name: g.title,
      description: g.description,
      // Point at our own canonical page; the Roblox listing is the sameAs
      url: `https://www.golazy.net/games/${g.slug}`,
      sameAs: g.url,
      image: `https://www.golazy.net${gamePicture(g.slug, "384.webp")}`,
      datePublished: g.released,
      gamePlatform: "Roblox",
      applicationCategory: "Game",
      operatingSystem: "Cross-platform",
      publisher: { "@type": "Organization", name: "GoLazy" },
    },
  })),
};

const PLAYS = Object.fromEntries(GAMES.map((game) => [game.universeId, savedStat(game.universeId)?.visits ?? 0]));

export default function GamesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <SiteHeader />
      <Shore cast="games" />
      <main id="main" className="page wrap">
        <h1>All {GAMES.length} games</h1>
        <GamesGrid plays={PLAYS} />
      </main>
      <SiteFooter />
    </>
  );
}
