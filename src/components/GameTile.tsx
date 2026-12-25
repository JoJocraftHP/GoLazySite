import Image from "next/image";
import type { ReactNode } from "react";
import type { Game } from "@/lib/data";
import { gamePicture } from "@/lib/numbers";

interface Props {
  game: Game;
  line: ReactNode;
  /** Takes the whole row and shows the wide picture. */
  wide?: boolean;
  /** On the first screen, so it loads at once. */
  soon?: boolean;
}

/** A normal link on purpose: the picture travels into the game page with a view transition between two documents. */
export default function GameTile({ game, line, wide = false, soon = false }: Props) {
  return (
    <a href={`/games/${game.slug}`} className={wide ? "tile tile--wide" : "tile"} data-wide={gamePicture(game.slug, "wide.webp")}>
      <Image
        src={gamePicture(game.slug, wide ? "wide.webp" : "384.webp")}
        alt=""
        width={wide ? 768 : 384}
        height={wide ? 432 : 384}
        loading={soon ? "eager" : "lazy"}
        fetchPriority={wide ? "high" : undefined}
        className="tile__picture"
      />
      <span className="tile__text">
        <span className="tile__name">{game.title}</span>
        <span className="tile__line">{line}</span>
        {wide && <span className="tile__about">{game.description}</span>}
      </span>
    </a>
  );
}
