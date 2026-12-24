"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { apps } from "@/lib/apps";

// Bloomword leads at rest; the tile then deals the others to the front in turn.
const HOME = Math.max(
  0,
  apps.findIndex((a) => a.slug === "bloomword"),
);
const STEP_MS = 1700;

const PHONE = "/showcase/reels/bloomword-phone-ranch";

// The foreground board loops at rest. Let the current move finish before
// dealing the four stills, then give the board a full turn again.
export function FamilyFan() {
  const ref = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(HOME);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const tile = ref.current?.closest(".bento-item");
    if (!tile) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(hover: none)");
    let inView = false;
    const sync = () => {
      const motion = inView && !document.hidden && !reduced.matches;
      const rotate =
        motion && (touch.matches || tile.matches(":hover, :focus-within"));
      setVisible(motion);
      setActive(rotate);
      if (!rotate) setFront(HOME);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.25;
        sync();
      },
      { threshold: 0.25 },
    );
    io.observe(tile);
    const events = ["mouseenter", "mouseleave", "focusin", "focusout"];
    events.forEach((event) => tile.addEventListener(event, sync));
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    touch.addEventListener("change", sync);
    return () => {
      io.disconnect();
      events.forEach((event) => tile.removeEventListener(event, sync));
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      touch.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    // A blocked or stalled video must not strand the other four apps.
    const timer = window.setTimeout(
      () => setFront((front + 1) % apps.length),
      front === HOME ? 10000 : STEP_MS,
    );
    return () => window.clearTimeout(timer);
  }, [active, front]);

  const n = apps.length;
  const half = Math.floor(n / 2);
  return (
    <div
      ref={ref}
      className="family-fan absolute inset-x-0 bottom-0 top-36 sm:top-28 md:top-24 z-10 overflow-hidden"
    >
      {apps.map((app, i) => {
        // -2..2: where this app sits relative to the front one.
        const slot = ((i - front + n + half) % n) - half;
        return (
          <div
            key={app.slug}
            className="family-card absolute bottom-0 left-1/2 overflow-hidden rounded-t-xl border border-b-0 border-foreground/15 bg-muted shadow-2xl"
            style={
              {
                "--slot": slot,
                "--depth": Math.abs(slot),
                zIndex: 10 - Math.abs(slot) * 2,
              } as CSSProperties
            }
            data-front={slot === 0 || undefined}
            data-bloomword={i === HOME || undefined}
          >
            <Image
              src={i === HOME ? PHONE + ".webp" : app.screen}
              unoptimized={i === HOME}
              alt=""
              fill
              className={
                i === HOME ? "object-contain" : "object-cover object-top"
              }
              sizes="(max-width: 768px) 45vw, 300px"
              priority={i === HOME}
            />
            {i === HOME && slot === 0 && visible && (
              <video
                className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                aria-hidden="true"
                tabIndex={-1}
                poster={PHONE + ".webp"}
                autoPlay
                muted
                playsInline
                loop={!active}
                onEnded={() => setFront((HOME + 1) % n)}
              >
                <source src={PHONE + ".webm"} type='video/webm; codecs="vp9"' />
                <source src={PHONE + ".mp4"} type="video/mp4" />
              </video>
            )}
            <span className="family-shade" aria-hidden="true" />
          </div>
        );
      })}
    </div>
  );
}
