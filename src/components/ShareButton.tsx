"use client";

import { useEffect, useState } from "react";

type State = "idle" | "copied" | "failed";

const WORDS: Record<State, string> = {
  idle: "Copy link",
  copied: "Link copied",
  failed: "Couldn't copy",
};

export default function ShareButton({ path, title }: { path: string; title: string }) {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state === "idle") {
      return;
    }

    const timer = setTimeout(() => setState("idle"), 3_200);

    return () => clearTimeout(timer);
  }, [state]);

  async function share() {
    const url = `${window.location.origin}${path}`;

    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      await navigator.share({ title, url }).catch(() => undefined);
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <button type="button" className="button button--quiet share" onClick={share}>
      <span aria-live="polite">{WORDS[state]}</span>
    </button>
  );
}
