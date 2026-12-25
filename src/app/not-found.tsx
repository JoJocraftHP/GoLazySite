import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GameTile from "@/components/GameTile";
import Shore from "@/components/Shore";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { OWN_GAMES } from "@/lib/data";
import { formatNumber } from "@/lib/format";
import { savedStat } from "@/lib/numbers";

export const metadata: Metadata = {
  title: "Page not found",
  description: "There is no page at this address on golazy.net.",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <Shore cast="free" />
      <main id="main" className="page wrap">
        <div className="lost">
          <Image src="/assets/hero/mark.webp" alt="" width={120} height={120} />
          <div>
            <h1>Nothing on the hook</h1>
            <p>There is no page at this address. The games are still here.</p>
            <Link href="/games" className="button button--main">
              See all games
            </Link>
          </div>
        </div>
        <div className="tiles tiles--four">
          {OWN_GAMES.slice(0, 4).map((game) => (
            <GameTile key={game.slug} game={game} line={`${formatNumber(savedStat(game.universeId)?.visits)} plays`} />
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
