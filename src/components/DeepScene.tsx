"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import PlayerTag from "./PlayerTag";
import { useGameStats } from "@/hooks/useGameStats";
import type { Game } from "@/lib/data";

/**
 * The hero: the GoLazy mark lies on the water and fishes in the real Deep Fishing picture. That picture is cut into
 * background, bait and pupil, so the bait can bob, the count can hang on the line, and the eye can follow the pointer.
 */
export default function DeepScene({ game, peak }: { game: Game; peak: number | null }) {
  const scene = useRef<HTMLDivElement>(null);
  const bait = useRef<HTMLDivElement>(null);
  const playing = useGameStats().get(game.universeId)?.playing ?? null;

  useEffect(() => {
    const box = scene.current;

    if (!box || !window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }

    let frame = 0;

    function look(event: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const area = box!.getBoundingClientRect();
        const x = event.clientX - (area.left + area.width * 0.655);
        const y = event.clientY - (area.top + area.height * 0.66);
        box!.style.setProperty("--look-x", String(Math.max(-1, Math.min(1, x / 420))));
        box!.style.setProperty("--look-y", String(Math.max(-1, Math.min(1, y / 420))));
      });
    }

    window.addEventListener("pointermove", look, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", look);
    };
  }, []);

  useEffect(() => {
    if (playing === null || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      return;
    }

    bait.current?.animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(16px)", offset: 0.3, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
        { transform: "translateY(-5px)", offset: 0.65 },
        { transform: "translateY(0)" },
      ],
      { duration: 900, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
    );
  }, [playing]);

  return (
    <div className="scene" ref={scene}>
      <div className="scene__deep">
        <Image src="/assets/hero/deep.webp" alt="" width={768} height={432} priority fetchPriority="high" decoding="sync" />
        <Image src="/assets/hero/pupil.webp" alt="" width={60} height={168} priority decoding="sync" className="scene__pupil" />
      </div>
      <Image src="/assets/hero/mark.webp" alt="" width={480} height={479} priority className="scene__mark" />
      <svg className="scene__rod" viewBox="0 0 220 110" aria-hidden="true">
        <path d="M214 104C150 78 78 44 6 6" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <div className="scene__front" aria-hidden="true" />
      <div className="scene__bob">
        <div className="scene__bait" ref={bait}>
          <span className="scene__line" />
          <Image src="/assets/hero/bait.webp" alt="" width={200} height={296} priority className="scene__catch" />
          <span className="scene__tag">
            <PlayerTag universeId={game.universeId} peak={peak} />
          </span>
        </div>
      </div>
    </div>
  );
}
