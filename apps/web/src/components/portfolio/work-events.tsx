"use client";
import { useEffect } from "react";
import { apps } from "@/lib/apps";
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
      if (a.origin === window.location.origin) {
        const path = a.pathname;
        if (/^\/demos\/(yoga|coaching|merch|crypto|artisan)$/.test(path))
          track("demo-open", { shop: path.split("/")[2] });
        else if (a.hash === "#contact") track("inquiry-click");
        else if (path === "/products/webshops") track("webshops-open");
        else if (path === "/blog/bloomword-visitors") track("visitors-story");
        return;
      }
      const app = apps.find(entry =>
        [entry.play, entry.shop, ...entry.stores.map(store => store.href)].some(
          link => new URL(link).href === a.href
        )
      );
      const kind = host === "play.google.com" ? "google-play"
        : host === "apps.apple.com" ? "app-store"
        : host === "app.veganiq.site" || host.startsWith("play.") ? "play"
        : host.startsWith("shop.") || host === "occupywallets.art" ? "shop"
        : null;
      if (kind) {
        track("work-outbound", { kind, host, ...(app && { product: app.slug }) });
        track("open-" + kind);
      }
    }
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, []);
  return null;
}
