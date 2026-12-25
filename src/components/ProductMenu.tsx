"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { TOOLS_URL, VALUES_URL } from "@/lib/data";

const PRODUCTS = [
  { name: "Games", line: "Our Roblox games", href: "/", current: true },
  { name: "Values", line: "Deep Fishing trading values", href: VALUES_URL, current: false },
  { name: "Tools", line: "Free tools for Roblox creators", href: TOOLS_URL, current: false },
];

export default function ProductMenu() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    menu.current?.querySelector("a")?.focus();

    function onPointer(event: PointerEvent) {
      const target = event.target as Node;

      if (!menu.current?.contains(target) && !button.current?.contains(target)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", onPointer);

    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  function close() {
    setOpen(false);
    button.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    const rows = Array.from(menu.current?.querySelectorAll("a") ?? []);
    const at = rows.indexOf(document.activeElement as HTMLAnchorElement);

    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === "Tab") {
      setOpen(false);
      return;
    }

    const next = { ArrowDown: at + 1, ArrowUp: at - 1 + rows.length, Home: 0, End: rows.length - 1 }[event.key];

    if (next === undefined) {
      return;
    }

    event.preventDefault();
    rows[next % rows.length]?.focus();
  }

  return (
    <div className="products">
      <button
        ref={button}
        type="button"
        className="products__mark"
        aria-label="GoLazy, switch product"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Image src="/assets/branding/golazy-96.webp" alt="" width={32} height={32} priority />
      </button>

      {open && (
        <>
          <div className="products__scrim" aria-hidden="true" />
          <div ref={menu} className="products__menu" role="menu" aria-label="GoLazy products" onKeyDown={onKeyDown}>
            {PRODUCTS.map((product) => (
              <a
                key={product.name}
                href={product.href}
                className="products__row"
                role="menuitem"
                tabIndex={-1}
                aria-current={product.current ? "true" : undefined}
              >
                <span>
                  <strong>{product.name}</strong>
                  <small>{product.line}</small>
                </span>
                {product.current && (
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                    <path d="M3 8.5l3.2 3L13 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
