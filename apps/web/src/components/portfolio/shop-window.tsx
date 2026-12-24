"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, ShoppingBag } from "lucide-react";
import styles from "./shop-window.module.css";

type Scene = {
  name: string;
  lead: string;
  accent: string;
  paper: string;
  face: string;
  booking: boolean;
  pictures: string[];
};

// Each scene is laid out inside the tile. Text can wrap and photos keep their
// original square frame, independent of the bento grid's row height.
export function ShopWindow({ scenes }: { scenes: Scene[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [current, select] = useState(0);

  useEffect(() => {
    const box = root.current;
    const tile = box?.closest<HTMLElement>(".bento-item");
    if (!tile || !box) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const touch = matchMedia("(hover: none)");
    let visible = false;
    let timer: number | undefined;
    const sync = () => {
      const engaged =
        tile.matches(":focus-within") ||
        (touch.matches ? visible : tile.matches(":hover"));
      if (reduced.matches || !engaged || document.hidden) {
        window.clearTimeout(timer);
        timer = undefined;
        select(0);
      } else if (timer === undefined) {
        const next = () => {
          select((i) => (i + 1) % scenes.length);
          timer = window.setTimeout(next, 2350);
        };
        timer = window.setTimeout(next, 850);
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.5;
        sync();
      },
      { threshold: 0.5 },
    );
    observer.observe(box);
    const events = ["mouseenter", "mouseleave", "focusin", "focusout"];
    events.forEach((event) => tile.addEventListener(event, sync));
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    sync();
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      events.forEach((event) => tile.removeEventListener(event, sync));
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [scenes.length]);

  return (
    <div
      ref={root}
      className={styles.window}
      aria-hidden="true"
      data-shop-window=""
    >
      {scenes.map(
        ({ name, lead, paper, accent, face, booking, pictures }, i) => (
          <div
            key={name}
            className={styles.scene}
            data-active={i === current}
            style={{ background: paper, color: accent }}
          >
            <div className={styles.copy}>
              <div className={styles.brand}>
                {booking ? (
                  <CalendarDays size={17} />
                ) : (
                  <ShoppingBag size={17} />
                )}
                {name}
              </div>
              <strong style={{ fontFamily: face }}>{lead}</strong>
              <div className={styles.steps}>
                {scenes.map((s, n) => (
                  <span key={s.name} data-on={i === n} />
                ))}
              </div>
            </div>
            <div className={styles.photos}>
              {pictures.map((slug, n) => (
                <Image
                  key={slug}
                  alt=""
                  width={192}
                  height={192}
                  sizes={
                    n === 0 ? "180px" : pictures.length === 2 ? "122px" : "88px"
                  }
                  src={`/images/samples/${slug}.webp`}
                />
              ))}
            </div>
          </div>
        ),
      )}
    </div>
  );
}
