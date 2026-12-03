import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ScrollReveal } from "@/components/scroll-reveal";
import { AppButtons } from "@/components/store-buttons";
import { apps } from "@/lib/apps";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Apps & Games: Play in Your Browser | Such Software",
    description:
      "Five apps and games from Such Software: Bauhaus Echo, Bloomword, Such Moon Launch, SuChoice, and Vegan IQ. Play free in your browser, or get them on the App Store and Google Play. One account, and a shop for each.",
    path: "/apps",
  }),
};

// The shared platform, in the words a player would use. Each claim is one the apps' own
// shops make today; keep it that way when editing.
const shared = [
  {
    title: "Play in your browser",
    body: "Every game here runs on the web. Open the link and play: nothing to install, and it is free to start.",
  },
  {
    title: "One Such Software account",
    body: "Sign in once with a Such Software account and it works across all five.",
  },
  {
    title: "Buy once, keep it everywhere",
    body: "What you buy in a game's shop belongs to your account, not to one device. Sign in somewhere else and it is there.",
  },
  {
    title: "A shop for each game",
    body: "Each game has its own shop with its upgrades and its merch: tees, mugs, totes, and stickers.",
  },
];

export default function AppsPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center bg-background text-foreground">
      <Header />
      <div id="main-content" className="z-10 w-full max-w-4xl mx-auto py-20 px-4 pb-24 md:pb-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 pb-2 brand-gradient-text">Apps &amp; Games</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Five games and apps of our own. Play any of them in your browser right now, or
            get them for iPhone, iPad, and Android.
          </p>
        </div>

        <ul className="flex flex-col gap-6 mb-16">
          {apps.map((app) => (
            <ScrollReveal as="li" key={app.slug} className="list-none">
              <div className={`rounded-2xl border ${app.border} bg-card p-6 flex items-center gap-6`}>
                <div className="relative hidden sm:block w-24 shrink-0 aspect-[480/935] overflow-hidden rounded-xl border border-border/60 bg-muted">
                  <Image
                    src={app.screen}
                    alt={app.screenAlt}
                    fill
                    className="object-cover object-top"
                    sizes="96px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <Image
                      src={app.icon}
                      alt=""
                      width={56}
                      height={56}
                      className="rounded-[22%] shrink-0"
                    />
                    <h2 className={`text-2xl font-bold ${app.color}`}>
                      <Link href={`/products/${app.slug}`} className="hover:underline">
                        {app.name}
                      </Link>
                    </h2>
                  </div>
                  <p className="text-base text-muted-foreground mb-5">{app.tagline}</p>
                  <AppButtons slug={app.slug} compact />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </ul>

        <ScrollReveal as="section" className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">One account, every device</h2>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed mb-8">
            The five share one platform, so you set things up once.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {shared.map((s) => (
              <div key={s.title} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-base text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground max-w-3xl">
            The web versions are the newest builds. App Store and Google Play updates follow them.
          </p>
        </ScrollReveal>

        <div className="flex justify-center mb-6 motion-reduce:hidden">
          <img src="/images/animations/games_pulse_bare_light.svg" alt="" aria-hidden="true" width={80} height={80} loading="lazy" className="w-20 h-20 opacity-50 block dark:hidden pointer-events-none" />
          <img src="/images/animations/games_pulse_bare.svg" alt="" aria-hidden="true" width={80} height={80} loading="lazy" className="w-20 h-20 opacity-50 hidden dark:block pointer-events-none" />
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Looking for our wallets and payment tools? They live on the{" "}
          <Link href="/crypto" className="font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors">
            cryptocurrency page
          </Link>
          .
        </p>
      </div>
      <MobileNav />
    </main>
  );
}
