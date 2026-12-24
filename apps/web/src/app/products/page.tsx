import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import {
  ProductsGrid,
  type ProductSection,
} from "@/components/portfolio/products-grid";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Portfolio | Such Software",
    description:
      "Play Bloomword, preview Le Morte Darthur, explore radiation.space and browse our webshops, apps, wallets and upcoming games.",
    path: "/products",
  }),
};

const sections: ProductSection[] = [
  {
    id: "play",
    heading: "Apps and games",
    items: [
      {
        title: "Bloomword",
        description:
          "Grow a forest with the words you find in today’s letters.",
        icon: "/images/products/letter-bat.jpg",
        href: "/products/bloomword",
      },
      {
        title: "Bauhaus Echo",
        description: "Memorize a pattern, then rebuild the artwork from tiles.",
        icon: "/images/products/bauhaus-echo.png",
        href: "/products/bauhaus-echo",
      },
      {
        title: "Such Moon Launch",
        description: "Steer a rocket past obstacles and land it on the moon.",
        icon: "/images/products/such-moon-launch.png",
        href: "/products/such-moon-launch",
      },
      {
        title: "Vegan IQ",
        description:
          "Try the daily plant-based trivia question and check the source behind the answer.",
        icon: "/images/products/vegan-iq.png",
        href: "/products/vegan-iq",
      },
      {
        title: "SuChoice",
        description: "Take a picture of the options and give the wheel a spin.",
        icon: "/images/products/suchoice.png",
        href: "/products/suchoice",
      },
      {
        title: "Mushroom Capital",
        description:
          "Grow a colony of mushrooms and start again with heirloom spores. Play the browser beta.",
        icon: "/images/products/mushroom-capital.png",
        href: "/products/mushroom-capital",
      },
    ],
  },
  {
    id: "stories",
    heading: "Stories and science",
    items: [
      {
        title: "Le Morte Darthur",
        description:
          "A first look at Malory’s knights in motion. Watch a moonlit ride and a fight beside the fire.",
        icon: "/images/products/arthur-initial.webp",
        href: "/products/le-morte-darthur",
      },
      {
        title: "radiation.space",
        description:
          "Explore radiation along an orbit, trace a cosmic ray through aluminum or try the particle primer.",
        icon: "/images/products/radiation-space.svg",
        href: "/products/radiation-space",
      },
      {
        title: "10 Minute Blocks",
        description:
          "Why do astronauts see flashes? Why does money work? Pick a ten-minute cut or watch a full episode.",
        icon: "/images/products/10-minute-blocks.png",
        href: "/products/10-minute-blocks",
      },
    ],
  },
  {
    id: "client",
    heading: "Client work",
    items: [
      {
        title: "Webshops",
        description:
          "Browse working stores or book a class on a sample calendar.",
        icon: "/images/products/occupy-wallets.png",
        href: "/products/webshops",
      },
      {
        title: "Custom Websites",
        description:
          "Commission a live dashboard, a multiplayer game or a web app for your business.",
        icon: "/images/products/custom-websites.svg",
        href: "/products/custom-websites",
      },
    ],
  },
  {
    id: "crypto",
    heading: "Wallets and markets",
    items: [
      {
        title: "Smirk Wallet",
        description:
          "Send and receive on desktop or in the browser. Tip by username on Telegram and Discord.",
        icon: "/images/products/smirk-wallet.png",
        href: "/products/smirk-wallet",
      },
      {
        title: "Hash Bags",
        description:
          "Manage Monero, Wownero and Bitcoin on mobile, with support for hardware wallets.",
        icon: "/images/products/hash-bags.png",
        href: "/products/hash-bags",
      },
      {
        title: "Neroswap",
        description:
          "Compare Monero, Wownero and Bitcoin prices across six exchanges.",
        icon: "/images/products/neroswap.svg",
        href: "/products/neroswap",
      },
      {
        title: "Wownerogue",
        description:
          "Escape a multiplayer dungeon before the next Monero or Wownero block arrives.",
        icon: "/images/products/privacy-labs.png",
        href: "/products/wownerogue",
      },
    ],
  },
  {
    id: "development",
    heading: "In development",
    items: [
      {
        title: "Farms and Revolutions",
        description:
          "We’re testing how the animals move around the farm and how the camera follows them.",
      },
      {
        title: "DWORFs: Flesh & Firmware",
        description:
          "Fit engineered beasts with mechanical upgrades and send your team into the arena.",
        icon: "/images/products/dworfs.svg",
      },
      {
        title: "Barns & Neutrons",
        description:
          "Explore the chart of nuclides by capturing neutrons and watching atoms decay.",
        icon: "/images/products/barns-and-neutrons.svg",
        href: "/products/barns-and-neutrons",
      },
      {
        title: "Alpha Doc",
        description:
          "Fight your way through a warped physics lab to reach your thesis defense.",
        icon: "/images/products/alpha-doc.svg",
        href: "/products/alpha-doc",
      },
      {
        title: "Decay Theory",
        description:
          "Guide Erwin the quantum cat through a platform game where the world decays atom by atom.",
        icon: "/images/products/decay-theory.svg",
        href: "/products/decay-theory",
      },
    ],
  },
];

export default function ProductsPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center bg-background text-foreground">
      <Header />
      <div
        id="main-content"
        className="z-10 w-full max-w-6xl mx-auto py-20 px-4 pb-24 md:pb-20"
      >
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 brand-gradient-text">
            Portfolio
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Play a game, explore a simulation or see what we’re building next.
          </p>
        </div>

        <ProductsGrid sections={sections} />

        <div className="flex justify-center mt-16 motion-reduce:hidden">
          <img
            src="/images/animations/anim3_matrix_light.svg"
            alt=""
            aria-hidden="true"
            className="w-20 h-20 opacity-40 block dark:hidden pointer-events-none"
          />
          <img
            src="/images/animations/anim3_matrix.svg"
            alt=""
            aria-hidden="true"
            className="w-20 h-20 opacity-50 hidden dark:block pointer-events-none"
          />
        </div>
      </div>
      <MobileNav />
    </main>
  );
}
