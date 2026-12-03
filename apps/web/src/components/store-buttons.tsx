'use client';

import { FaApple, FaGooglePlay, FaPlay } from "react-icons/fa6";
import { Button } from "@repo/ui/components/button";
import { appBySlug, type AppSlug } from "@/lib/apps";

type StoreLink = {
  platform: "apple" | "google";
  /** Live store URL, or `null` to render a disabled "Coming Soon" button. */
  href: string | null;
};

type StoreButtonsProps = {
  links: StoreLink[];
  /** The playable web build. Rendered first and as the primary button: no install, no store. */
  play?: string;
  extraLinks?: { href: string; label: string }[];
  /** Tighter buttons, for a row that has to fit beside other content. */
  compact?: boolean;
};

const platformConfig = {
  apple: { icon: FaApple, label: "App Store" },
  google: { icon: FaGooglePlay, label: "Google Play" },
} as const;

export function StoreButtons({ links, play, extraLinks, compact }: StoreButtonsProps) {
  const size = compact ? "default" : "lg";
  return (
    <div className={`flex flex-wrap not-prose ${compact ? "gap-3" : "gap-4"}`}>
      {play && (
        <Button asChild size={size}>
          <a href={play} target="_blank" rel="noopener noreferrer">
            <FaPlay className="h-4 w-4 mr-2" aria-hidden="true" />
            Play in your browser
          </a>
        </Button>
      )}
      {links.map(({ platform, href }) => {
        const { icon: Icon, label } = platformConfig[platform];
        if (href === null) {
          return (
            <Button key={platform} variant="outline" size={size} disabled>
              <Icon className="h-5 w-5 mr-2" aria-hidden="true" />
              {label}: Coming Soon
            </Button>
          );
        }
        return (
          <Button key={platform} asChild variant="outline" size={size}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <Icon className="h-5 w-5 mr-2" aria-hidden="true" />
              {label}
            </a>
          </Button>
        );
      })}
      {extraLinks?.map(({ href, label }) => (
        <Button key={href} asChild variant="outline" size={size}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        </Button>
      ))}
    </div>
  );
}

/** Play first, stores second, then the app's own shop: the order every app surface uses. */
export function AppButtons({ slug, extraLinks, compact }: { slug: AppSlug; extraLinks?: { href: string; label: string }[]; compact?: boolean }) {
  const app = appBySlug(slug);
  return (
    <StoreButtons
      compact={compact}
      play={app.play}
      links={app.stores}
      extraLinks={[{ href: app.shop, label: "Shop" }, ...(extraLinks ?? [])]}
    />
  );
}

// Pre-configured components for use in MDX blog posts
export function VeganIqStoreButtons() {
  return <AppButtons slug="vegan-iq" />;
}

export function SuchoiceStoreButtons() {
  return <AppButtons slug="suchoice" />;
}

export function SuchMoonLaunchStoreButtons() {
  return <AppButtons slug="such-moon-launch" />;
}

export function WownerogueLinks() {
  // Wownerogue is a browser game, not a store app: link the two live instances + source.
  return (
    <StoreButtons
      links={[]}
      extraLinks={[
        { href: "https://play.wowne.ro", label: "Play Free (Wownero)" },
        { href: "https://monerogue.app", label: "Monero Stagenet" },
        { href: "https://github.com/Such-Software/wownerogue", label: "Source on GitHub" },
      ]}
    />
  );
}

export function BauhausEchoStoreButtons() {
  return (
    <AppButtons
      slug="bauhaus-echo"
      extraLinks={[{ href: "https://suchsoftware.itch.io/bauhaus-echo", label: "itch.io: $2" }]}
    />
  );
}
