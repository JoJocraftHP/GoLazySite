"use client";

import { useEffect, useState } from "react";

type State = "idle" | "copied" | "failed";

export default function CopyText({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state === "idle") {
      return;
    }

    const timer = setTimeout(() => setState("idle"), 3_200);

    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  const words: Record<State, string> = { idle: label, copied: "Copied", failed: "Couldn't copy" };

  return (
    <button type="button" className="button button--quiet copy" onClick={copy}>
      <span aria-live="polite">{words[state]}</span>
    </button>
  );
}
