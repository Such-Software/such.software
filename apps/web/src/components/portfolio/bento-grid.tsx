import { Card } from "@repo/ui/components/card";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { HoverVignette } from "@/components/showcase/hover-vignette";
import { apps } from "@/lib/apps";

// Literal class strings per color so Tailwind's JIT keeps them (no dynamic interpolation).
// The colour tint + border only paint on hover/focus (via the `group/tile` link); at rest
// the .bento-item CSS keeps the card chrome transparent so tiles read as title + render only.
const cardBg: Record<string, string> = {
  orange: "group-hover/tile:!bg-orange-50/95 dark:group-hover/tile:!bg-orange-950/95 group-focus-within/tile:!bg-orange-50/95 dark:group-focus-within/tile:!bg-orange-950/95 group-hover/tile:!border-orange-500/20 group-focus-within/tile:!border-orange-500/20",
  yellow: "group-hover/tile:!bg-yellow-50/95 dark:group-hover/tile:!bg-yellow-950/95 group-focus-within/tile:!bg-yellow-50/95 dark:group-focus-within/tile:!bg-yellow-950/95 group-hover/tile:!border-yellow-500/20 group-focus-within/tile:!border-yellow-500/20",
  amber: "group-hover/tile:!bg-amber-50/95 dark:group-hover/tile:!bg-amber-950/95 group-focus-within/tile:!bg-amber-50/95 dark:group-focus-within/tile:!bg-amber-950/95 group-hover/tile:!border-amber-500/20 group-focus-within/tile:!border-amber-500/20",
  emerald: "group-hover/tile:!bg-emerald-50/95 dark:group-hover/tile:!bg-emerald-950/95 group-focus-within/tile:!bg-emerald-50/95 dark:group-focus-within/tile:!bg-emerald-950/95 group-hover/tile:!border-emerald-500/20 group-focus-within/tile:!border-emerald-500/20",
  blue: "group-hover/tile:!bg-blue-50/95 dark:group-hover/tile:!bg-blue-950/95 group-focus-within/tile:!bg-blue-50/95 dark:group-focus-within/tile:!bg-blue-950/95 group-hover/tile:!border-blue-500/20 group-focus-within/tile:!border-blue-500/20",
  green: "group-hover/tile:!bg-green-50/95 dark:group-hover/tile:!bg-green-950/95 group-focus-within/tile:!bg-green-50/95 dark:group-focus-within/tile:!bg-green-950/95 group-hover/tile:!border-green-500/20 group-focus-within/tile:!border-green-500/20",
};
const titleColor: Record<string, string> = {
  orange: "text-orange-700 dark:text-orange-400",
  yellow: "text-yellow-700 dark:text-yellow-400",
  amber: "text-amber-700 dark:text-amber-400",
  emerald: "text-emerald-700 dark:text-emerald-400",
  blue: "text-blue-700 dark:text-blue-400",
  green: "text-green-700 dark:text-green-400",
};
const imgBorder: Record<string, string> = {
  orange: "border-orange-500/10",
  yellow: "border-yellow-500/10",
  amber: "border-amber-500/10",
  emerald: "border-emerald-500/10",
  blue: "border-blue-500/10",
  green: "border-green-500/10",
};
// The pulse ring's colour. A literal per tile colour because it feeds a CSS custom property
// (the conic gradient in globals.css), which Tailwind classes cannot reach.
const accentHex: Record<string, string> = {
  orange: "#f97316",
  yellow: "#eab308",
  amber: "#f59e0b",
  emerald: "#10b981",
  blue: "#3b82f6",
  green: "#22c55e",
};
const spanClass: Record<number, string> = {
  1: "md:col-span-1",
  2: "md:col-span-2",
};
const rowClass: Record<number, string> = {
  1: "",
  2: "md:row-span-2",
};

type Item = {
  name: string;
  tagline: string;
  color: keyof typeof titleColor;
  span: 1 | 2;
  /** Grid row span (md+). 2 = a tall tile (e.g. the 2x2 Webshops feature). Default 1. */
  rows?: 1 | 2;
  image: string;
  alt: string;
  href: string;
  external?: boolean;
  /**
   * Optional hover/focus "vignette", a transparent alpha-WebM 3D render from the
   * game/app that plays OVER this tile's static art on hover or keyboard focus.
   * Purely additive: with no assets present (or on Safari / reduced-motion) the tile
   * renders exactly as its static `image`. Asset convention:
   *   webm:   /showcase/vignettes/<slug>.webm  (VP9 + alpha)
   *   poster: /showcase/vignettes/<slug>.png   (transparent RGBA PNG)
   */
  vignette?: { webm: string; poster: string; webmDark?: string; posterDark?: string; mp4?: string; fit?: "contain" | "cover" };
  /**
   * The app-family tile: instead of one piece of art it shows the five apps side by side,
   * each as a capture of its live web build. `image` and `alt` are unused for this tile.
   */
  family?: boolean;
};

// Five tiles over a 3x3 grid: the app family is the 2x2 feature, Vegan IQ (the showcase app)
// and Smirk stack to its right, then Webshops (2x1) and radiation.space (a loop recorded
// from the live site) close the bottom row. Auto-placement fills exactly:
// (r1-2,c1-2) / (r1,c3) / (r2,c3) / (r3,c1-2) / (r3,c3).
// Videos play on hover/focus on desktop and while on screen on no-hover (touch) devices.
const items: Item[] = [
  // The five apps as one family. The tagline names them, so the captures are decorative to a
  // screen reader (empty alt) and the link's accessible name stays one readable sentence.
  { name: "Five apps, one account", tagline: `${apps.slice(0, -1).map((a) => a.name).join(", ")}, and ${apps[apps.length - 1].name}. Play in your browser.`, color: "blue", span: 2, rows: 2, image: "", alt: "", href: "/apps", family: true },
  // Cover reel from the vegan-IQ social pipeline: logo panel at rest, card-flips to a real
  // quiz question (unanswered -> answered) on hover, flips back for a perfect loop seam.
  { name: "Vegan IQ", tagline: "Plant-based trivia with a source behind every answer.", color: "green", span: 1, image: "/showcase/reels/vegan-iq.jpg", alt: "Vegan IQ plant-based trivia game", href: "/products/vegan-iq", vignette: { webm: "/showcase/reels/vegan-iq.webm", poster: "/showcase/reels/vegan-iq.jpg", mp4: "/showcase/reels/vegan-iq.mp4", fit: "cover" } },
  // 3D smirk coin (our engine + sg_outline inset ink): rests smirk-up, hover tosses it with a
  // decelerating end-over-end tumble (the suchoice coin-flip feel), lands $-up, half-flips home.
  { name: "Smirk Wallet", tagline: "Non-custodial browser wallet with social tipping.", color: "amber", span: 1, image: "/images/products/smirk-wallet.png", alt: "Smirk Wallet browser extension", href: "https://smirk.cash", external: true, vignette: { webm: "/showcase/vignettes/smirk.webm", poster: "/showcase/vignettes/smirk.png" } },
  { name: "Webshops", tagline: "Custom storefronts we build and host on our own platform.", color: "emerald", span: 2, image: "/showcase/reels/webshops.jpg", alt: "Differently themed demo storefronts built on the same platform", href: "/products/webshops", vignette: { webm: "/showcase/reels/webshops.webm", poster: "/showcase/reels/webshops.jpg", mp4: "/showcase/reels/webshops.mp4", fit: "cover" } },
  // Recorded from the live site's own renderer: the camera sways around Earth through the
  // radiation belts and back (a sine, so frame 119 meets frame 1 with no seam).
  { name: "radiation.space", tagline: "The space radiation environment in 3D, free in the browser.", color: "blue", span: 1, image: "/showcase/reels/radiation-space.jpg", alt: "Earth and its radiation belts in 3D on radiation.space", href: "/products/radiation-space", vignette: { webm: "/showcase/reels/radiation-space.webm", poster: "/showcase/reels/radiation-space.jpg", mp4: "/showcase/reels/radiation-space.mp4", fit: "cover" } },
];

// The fan the five captures rest in: outer screens sit lower and lean out, the middle one
// stands straight. On hover/focus they level out one after another (see .family-screen in
// globals.css). Indexed by position, so it stays symmetric if the family changes size.
function fanStyle(i: number, count: number): CSSProperties {
  const offset = i - (count - 1) / 2;
  return {
    "--i": i,
    "--rest-y": `${Math.abs(offset) * 9}px`,
    "--rest-r": `${offset * 2.5}deg`,
  } as CSSProperties;
}

/**
 * Five live web builds, side by side. Real captures of each game running in a browser, not
 * mockups; lazy-loaded through next/image at the size they are shown, in boxes whose size
 * is fixed by the grid, so they cost nothing above the fold and shift nothing when they land.
 */
function FamilyFan() {
  // Overlapped like a hand of cards. The fan is a size container: each screen is as tall as the
  // tile allows (or as wide as five can share), and the overlap is whatever makes the five
  // span the width exactly (see .family-fan in globals.css). The middle screen sits on top.
  const mid = (apps.length - 1) / 2;
  return (
    <div className="family-fan absolute inset-x-4 bottom-0 top-24 md:top-28 z-10 flex items-end justify-center px-2 sm:px-6 pt-2 overflow-hidden">
      {apps.map((app, i) => (
        <div
          key={app.slug}
          className="family-screen relative shrink-0 overflow-hidden rounded-t-lg md:rounded-t-xl border border-b-0 border-foreground/15 bg-muted shadow-xl"
          style={{ ...fanStyle(i, apps.length), zIndex: 10 - Math.round(Math.abs(i - mid) * 2) }}
        >
          <Image
            src={app.screen}
            alt=""
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 30vw, 260px"
          />
        </div>
      ))}
    </div>
  );
}

function BentoCard({ item, delay }: { item: Item; delay: number }) {
  // Feature tiles (a live vignette) drop the static screenshot, since the transparent poster is the
  // rest state, and grow + lift above their neighbours on hover so the animation is the focus.
  const feature = !!item.vignette || !!item.family;
  const inner = (
    <Card className={`h-full glass-card group min-h-[300px] rounded-[2.5rem] ${cardBg[item.color]} cursor-pointer`}>
      {/* The brand pulse, as a light that travels the tile's edge while it is hovered or
          focused. Decorative, and absent entirely under prefers-reduced-motion. */}
      <span aria-hidden="true" className="bento-pulse" />
      <div className="absolute inset-x-0 top-0 z-20 p-6 bg-gradient-to-b from-background/95 to-transparent pointer-events-none">
        <h3 className={`text-xl font-bold ${titleColor[item.color]}`}>{item.name}</h3>
        <p className="text-sm mt-1 text-foreground font-semibold">{item.tagline}</p>
      </div>
      {item.family ? (
        <FamilyFan />
      ) : (
      <div className={`absolute inset-x-4 bottom-4 top-24 rounded-lg overflow-hidden z-10 bg-black/5 dark:bg-white/5 border ${imgBorder[item.color]} shadow-inner`}>
        {item.vignette ? (
          <HoverVignette
            webm={item.vignette!.webm}
            poster={item.vignette!.poster}
            webmDark={item.vignette!.webmDark}
            posterDark={item.vignette!.posterDark}
            mp4={item.vignette!.mp4}
            fit={item.vignette!.fit}
          />
        ) : (
          <Image
            src={item.image}
            alt={item.alt}
            fill
            className="object-contain p-2 opacity-60 transition-transform duration-1000 group-hover:scale-105"
            sizes="(max-width: 768px) 65vw, 280px"
          />
        )}
      </div>
      )}
    </Card>
  );

  const className = `bento-item group/tile ${spanClass[item.span]} ${rowClass[item.rows ?? 1]}${
    feature
      ? " relative z-0 transition-transform duration-500 ease-out will-change-transform motion-safe:hover:scale-[1.05] motion-safe:hover:z-30 focus-visible:z-30"
      : ""
  }`;
  const style = { animationDelay: `${delay}ms`, "--tile-accent": accentHex[item.color] } as CSSProperties;

  return item.external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
      {inner}
    </a>
  ) : (
    <Link href={item.href} className={className} style={style}>
      {inner}
    </Link>
  );
}

export const PortfolioGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] gap-6 w-full max-w-7xl mx-auto p-4 z-10 relative">
      {items.map((item, i) => (
        <BentoCard key={item.name} item={item} delay={i * 75} />
      ))}
    </div>
  );
};
