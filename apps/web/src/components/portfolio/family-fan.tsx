"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { apps } from "@/lib/apps";

// Bloomword leads at rest; the tile then deals the others to the front in turn.
const HOME = Math.max(0, apps.findIndex((a) => a.slug === "bloomword"));
const STEP_MS = 1700;

/**
 * The five apps as a carousel of real browser captures. One screen stands in front at full
 * tile height and the rest step back to either side. While the tile is hovered or focused
 * (or, on touch screens, while it is on screen) the next app rotates to the front every
 * STEP_MS, so every app gets its turn; leaving the tile brings Bloomword back. Under
 * prefers-reduced-motion it stays still on Bloomword. Positions are pure CSS transforms
 * (see .family-card in globals.css), so a rotation never reflows the page.
 */
export function FamilyFan() {
  const ref = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(HOME);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const tile = ref.current?.closest(".bento-item");
    if (!tile) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const on = () => setActive(true);
    const off = () => {
      setActive(false);
      setFront(HOME);
    };
    if (window.matchMedia("(hover: hover)").matches) {
      tile.addEventListener("mouseenter", on);
      tile.addEventListener("mouseleave", off);
      tile.addEventListener("focusin", on);
      tile.addEventListener("focusout", off);
      return () => {
        tile.removeEventListener("mouseenter", on);
        tile.removeEventListener("mouseleave", off);
        tile.removeEventListener("focusin", on);
        tile.removeEventListener("focusout", off);
      };
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? on() : off()), { threshold: 0.6 });
    io.observe(tile);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    // The first step comes quickly, so a hover visibly does something.
    const first = setTimeout(() => setFront((f) => (f + 1) % apps.length), 350);
    const loop = setInterval(() => setFront((f) => (f + 1) % apps.length), STEP_MS);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
    };
  }, [active]);

  const n = apps.length;
  const half = Math.floor(n / 2);
  return (
    <div ref={ref} className="family-fan absolute inset-x-0 bottom-0 top-36 sm:top-28 md:top-24 z-10 overflow-hidden">
      {apps.map((app, i) => {
        // -2..2: where this app sits relative to the front one.
        const slot = ((i - front + n + half) % n) - half;
        return (
          <div
            key={app.slug}
            className="family-card absolute bottom-0 left-1/2 overflow-hidden rounded-t-xl border border-b-0 border-foreground/15 bg-muted shadow-2xl"
            style={{ "--slot": slot, "--depth": Math.abs(slot), zIndex: 10 - Math.abs(slot) * 2 } as CSSProperties}
            data-front={slot === 0 || undefined}
          >
            <Image
              src={app.screen}
              alt=""
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 45vw, 300px"
              priority={i === HOME}
            />
            <span className="family-shade" aria-hidden="true" />
          </div>
        );
      })}
    </div>
  );
}
