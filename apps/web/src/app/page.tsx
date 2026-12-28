import type { Metadata } from "next";
import { HoverVignette } from "@/components/showcase/hover-vignette";
import { PortfolioGrid } from "@/components/portfolio/bento-grid";
import { ContactForm } from "@/components/contact/contact-form";

import { ServicesPreview } from "@/components/landing/services-preview";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HomeShell } from "@/components/landing/home-shell";

import Link from "next/link";

export const metadata: Metadata = {
  verification: {
    other: { "p:domain_verify": "04422e1f3121a8db2482346915975bba" },
  },
};

export default function Home() {
  return (
    <HomeShell>
      <div
        id="main-content"
        className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center pt-28 sm:pt-32 pb-10 px-4 text-center scroll-mt-28"
      >
        {/* Decorative aura behind the title (aria-hidden, LCP-safe, motion-safe). */}
        <div
          aria-hidden="true"
          className="hero-aura pointer-events-none absolute left-1/2 top-24 sm:top-16 -z-10 h-64 w-[46rem] max-w-[92vw] rounded-full bg-[#12857e]/25 blur-3xl"
        />
        <p className="mb-3 text-base font-bold uppercase tracking-[0.2em] text-teal-800 dark:text-teal-300 sm:text-lg">
          Such Software
        </p>
        <h1
          id="hero-title"
          className="hero-title mb-4 text-[clamp(1.875rem,11.5vw,2.875rem)] font-extrabold uppercase leading-[1.03] tracking-[-0.03em] [word-spacing:0.07em] dark:brightness-125 sm:text-[5.5vw] lg:text-[min(4.65vw,4.5rem)]"
        >
          <span className="block sm:inline">Precision</span>{" "}
          Engineering{" "}
          <span className="block lg:inline">for All</span>
        </h1>
        <p className="mb-6 text-[clamp(1rem,5vw,1.5rem)] font-medium text-slate-700 dark:text-slate-300">
          Apps, Games, and E-commerce
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-9">
          <Link
            href="#work"
            data-work="see-work"
            className="rounded-full bg-primary text-primary-foreground font-semibold px-5 py-3"
          >
            See our work
          </Link>
          <Link
            href="#contact"
            className="rounded-full border border-current px-5 py-3 font-semibold"
          >
            Start a Project
          </Link>
        </div>
        <section
          id="work"
          className="scroll-mt-28 w-full max-w-6xl grid sm:grid-cols-2 gap-5 text-left mb-12"
        >
          {[
            {
              title: "Bloomword",
              tag: "Live in your browser",
              reel: "bloomword-hero-bat",
              copy: "Spell BAT and watch two B’s turn into wings. Each daily puzzle hides one of 71 visitors. The new look comes to phones soon.",
              label: "Play today’s puzzle",
              url: "https://play.bloomword.earth",
              more: "How we built the bat",
              href: "/blog/bloomword-visitors",
              accent: "text-lime-800 dark:text-lime-300",
            },
            {
              title: "Le Morte Darthur",
              tag: "Playable · Part I",
              reel: "arthur-ride",
              lightweight: "arthur-moonride",
              copy: "A lady asks King Arthur for a champion. She gets the kitchen boy. She has a few things to say about that.",
              label: "Play Part I",
              url: "https://play.lemortedarthur.com/",
              more: "Watch the scenes",
              href: "/products/le-morte-darthur",
              accent: "text-amber-800 dark:text-amber-300",
            },
          ].map(
            ({
              title,
              copy,
              tag,
              reel,
              lightweight,
              label,
              url,
              more,
              href,
              accent,
            }) => (
              <article
                key={reel}
                data-feature={reel}
                className="group relative isolate flex flex-col overflow-hidden rounded-3xl border border-border bg-background/85"
              >
                <div className="relative aspect-video bg-slate-950">
                  <HoverVignette
                    fit="cover"
                    warmOnApproach={!!lightweight}
                    motionFallback={
                      lightweight
                        ? "/showcase/reels/arthur-moonride-motion.webp"
                        : undefined
                    }
                    webm={`/showcase/reels/${lightweight ?? reel}.webm`}
                    mp4={`/showcase/reels/${lightweight ?? reel}.mp4`}
                    poster={`/showcase/reels/${lightweight ?? reel}.${lightweight ? "webp" : "jpg"}`}
                  />
                </div>
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <span
                    className={`text-sm uppercase font-bold tracking-widest ${accent}`}
                  >
                    {tag}
                  </span>
                  <h2 className="text-3xl font-bold mt-2 mb-2">{title}</h2>
                  <p className="mb-4 text-lg text-muted-foreground">{copy}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5">
                    <a
                      href={url}
                      data-work={reel}
                      className="font-semibold py-3 underline underline-offset-4 after:absolute after:inset-0 after:z-20"
                    >
                      {label} {url.startsWith("/") ? "→" : "↗"}
                    </a>
                    {href && (
                      <Link
                        className="relative z-30 py-3 underline underline-offset-4"
                        href={href}
                      >
                        {more} →
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ),
          )}
        </section>
        <ScrollReveal
          as="section"
          className="w-full max-w-6xl mx-auto mb-16 px-4"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-6">
            More of our work
          </h2>
          <PortfolioGrid />
        </ScrollReveal>

        <ScrollReveal className="w-full">
          <ServicesPreview />
        </ScrollReveal>

        <ScrollReveal className="w-full max-w-6xl mx-auto mb-20 px-4">
          <section className="mb-12 text-left rounded-3xl bg-emerald-950 text-white p-6 sm:p-10">
            <h2 className="text-3xl font-bold mb-3">What happens when a client needs to reschedule?</h2>
            <p className="text-lg max-w-2xl">Book a class at our sample studio. Move it to a different day. No account, payment, or email required.</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6">
              <Link href="/demos/yoga" className="rounded-full px-5 py-3 bg-emerald-100 text-emerald-950 font-bold">Try the calendar →</Link>
              <Link href="/products/webshops" className="py-3 underline underline-offset-4">See shops and pricing options</Link>
            </div>
          </section>
          <div className="text-left mb-12 section-container border-l-4 border-l-purple-500">
            <h2 className="text-3xl font-bold mb-3 tracking-tight text-foreground">
              Inclusive by Design
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
              The web should work for everyone. We engineer to meet WCAG 2.2 AA
              and audit against it, and we build for performance on older
              hardware and slow connections.
            </p>
          </div>
          <div className="section-container text-left border-l-4 border-l-amber-500">
            <h2 className="text-3xl font-bold mb-3">Space radiation</h2>
            <p className="max-w-3xl text-lg text-muted-foreground">
              Why do astronauts see flashes of light with their eyes closed? In{" "}
              <a
                className="underline"
                href="https://10minuteblocks.com/episodes/block-4/?cut=ten#watch"
              >
                10 Minute Blocks
              </a>
              , John Winter Murphy explores what happens when cosmic rays reach
              an astronaut’s eyes.
            </p>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              What gets through the spacecraft wall? At{" "}
              <a
                className="underline"
                href="https://radiation.space/collisions/?scene=wall&amp;particle=Fe56"
              >
                radiation.space
              </a>
              , pause a simulated collision and follow individual particles
              through the aluminum.
            </p>
            <Link
              href="/blog/radiation-space-primer"
              className="inline-block mt-5 text-lg underline"
            >
              Read the technical report on radiation.space and its particle
              primer →
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal
          as="section"
          className="w-full mt-20 mb-20 pb-16 md:pb-0 flex flex-col items-center"
        >
          <div
            id="contact"
            className="scroll-mt-28 w-full max-w-6xl text-left mb-12 section-container border-l-4 border-l-cyan-500"
          >
            <h2 className="text-3xl font-bold mb-3 tracking-tight text-foreground">
              Start a Project
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
              We quote fixed builds and take on selected shops for a share of
              sales.
            </p>
          </div>
          <ContactForm />
        </ScrollReveal>
      </div>
    </HomeShell>
  );
}
