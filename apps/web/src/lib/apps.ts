// The five consumer apps, declared once. /apps, the homepage family tile, the product pages
// and the MDX store buttons all read this, so a play URL or store link cannot drift between
// them. Every `play` and `shop` URL here was loaded and confirmed to serve the real thing
// before it was written down; add one only after doing the same.

export type AppSlug = "bauhaus-echo" | "bloomword" | "such-moon-launch" | "suchoice" | "vegan-iq";

export type StoreLink = { platform: "apple" | "google"; href: string };

export type AppEntry = {
  slug: AppSlug;
  name: string;
  tagline: string;
  /** Square app icon. */
  icon: string;
  /** Portrait capture of the live web build, 480x935. */
  screen: string;
  screenAlt: string;
  /** The playable web build. */
  play: string;
  /** The app's own shop: unlocks and merch. */
  shop: string;
  /** The app's own site, where it has one. */
  site: string;
  stores: StoreLink[];
  color: string;
  border: string;
};

export const apps: AppEntry[] = [
  {
    slug: "bauhaus-echo",
    name: "Bauhaus Echo",
    tagline: "A visual memory puzzle. See the pattern, then rebuild it.",
    icon: "/images/products/bauhaus-echo.png",
    screen: "/images/apps/web/bauhaus-echo.webp",
    screenAlt: "Bauhaus Echo running in a browser: the title card over colored geometric shapes",
    play: "https://play.bauhausecho.com",
    shop: "https://shop.bauhausecho.com",
    site: "https://bauhausecho.com",
    stores: [
      { platform: "apple", href: "https://apps.apple.com/us/app/bauhaus-echo/id6759010657" },
      { platform: "google", href: "https://play.google.com/store/apps/details?id=com.suchsoftware.bauhausecho" },
    ],
    color: "text-blue-700 dark:text-blue-400",
    border: "border-blue-500/20",
  },
  {
    slug: "bloomword",
    name: "Bloomword",
    tagline: "A daily word game where every word you find grows a living tree.",
    icon: "/images/products/bloomword.png",
    screen: "/images/apps/web/bloomword-forest.webp",
    screenAlt: "Bloomword running in a browser: a tree of letters above the Daily Puzzle menu",
    play: "https://play.bloomword.earth",
    shop: "https://shop.bloomword.earth",
    site: "https://bloomword.earth",
    stores: [
      { platform: "apple", href: "https://apps.apple.com/us/app/bloomword-grow-your-vocab/id6781658542" },
      { platform: "google", href: "https://play.google.com/store/apps/details?id=com.suchsoftware.bloomword" },
    ],
    color: "text-green-700 dark:text-green-400",
    border: "border-green-500/20",
  },
  {
    slug: "such-moon-launch",
    name: "Such Moon Launch",
    tagline: "A rocket-landing arcade across the solar system. Vry rocket. Much landing.",
    icon: "/images/products/such-moon-launch.png",
    screen: "/images/apps/web/such-moon-launch.webp",
    screenAlt: "Such Moon Launch running in a browser: the pixel-art main menu over the Moon",
    play: "https://play.moonlaunch.space",
    shop: "https://shop.moonlaunch.space",
    site: "https://moonlaunch.space",
    stores: [
      { platform: "apple", href: "https://apps.apple.com/us/app/such-moon-launch/id6767909623" },
      { platform: "google", href: "https://play.google.com/store/apps/details?id=com.suchsoftware.suchmoonlaunch" },
    ],
    color: "text-amber-700 dark:text-amber-400",
    border: "border-amber-500/20",
  },
  {
    slug: "suchoice",
    name: "SuChoice",
    tagline: "Eight ways to settle a decision, from a coin flip to a bracket.",
    icon: "/images/products/suchoice.png",
    screen: "/images/apps/web/suchoice.webp",
    screenAlt: "SuChoice running in a browser: eight decision modes including Coin Flip, Wheel and Dice",
    play: "https://play.suchoice.com",
    shop: "https://shop.suchoice.com",
    site: "https://suchoice.com",
    stores: [
      { platform: "apple", href: "https://apps.apple.com/us/app/suchoice/id6759626658" },
      { platform: "google", href: "https://play.google.com/store/apps/details?id=com.suchsoftware.suchoice" },
    ],
    color: "text-pink-700 dark:text-pink-400",
    border: "border-pink-500/20",
  },
  {
    slug: "vegan-iq",
    name: "Vegan IQ",
    tagline: "Plant-based trivia with a source behind every answer.",
    icon: "/images/products/vegan-iq.png",
    screen: "/images/apps/web/vegan-iq.webp",
    screenAlt: "Vegan IQ running in a browser: today's Daily question and quiz modes",
    play: "https://app.veganiq.site",
    shop: "https://shop.veganiq.site",
    site: "https://veganiq.site",
    stores: [
      { platform: "apple", href: "https://apps.apple.com/us/app/vegan-iq-plant-based-trivia/id6761139580" },
      { platform: "google", href: "https://play.google.com/store/apps/details?id=com.veganiq.vegan_iq" },
    ],
    color: "text-green-700 dark:text-green-400",
    border: "border-green-500/20",
  },
];

export function appBySlug(slug: AppSlug): AppEntry {
  const app = apps.find((a) => a.slug === slug);
  if (!app) throw new Error(`apps: no app with slug "${slug}"`);
  return app;
}
