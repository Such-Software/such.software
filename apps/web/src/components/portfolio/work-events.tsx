"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

// Only send labels from our own markup. URLs and query strings can contain personal data.
export function WorkEvents() {
  useEffect(() => {
    function click(e: MouseEvent) {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (!a) return;
      const work = a.dataset.work;
      if (work) track("selected-work", { work });
      const host = a.hostname;
      const kind = host.startsWith("play.")
        ? "play"
        : host.startsWith("shop.") || host === "occupywallets.art"
          ? "shop"
          : null;
      if (kind) track("work-outbound", { kind, host });
    }
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, []);
  return null;
}
