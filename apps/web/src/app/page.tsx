import Image from "next/image";
import { PortfolioGrid } from "@/components/portfolio/bento-grid";
import { ContactForm } from "@/components/contact/contact-form";

import { ServicesPreview } from "@/components/landing/services-preview";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HomeShell } from "@/components/landing/home-shell";

import Link from "next/link";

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
        <h1
          id="hero-title"
          className="hero-title text-[clamp(1.75rem,9.5vw,2.25rem)] sm:text-5xl md:text-7xl font-bold mb-6 pb-2"
        >
          Online stores, apps and games
        </h1>
        <p className="max-w-xl text-xl text-muted-foreground mb-6">
          We’re a software studio in Kennett Square, Pennsylvania. We build for
          clients and make games of our own.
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
            [
              "Bloomword",
              "A word game with a shy bat. Read the letters on its wings before it folds them up.",
              "wing",
              "Play Bloomword",
              "https://play.bloomword.earth/",
              "Inside the animation",
              "/blog/bloomword-bat",
            ],
            [
              "Occupy Wallets",
              "An artist’s shop where sold originals can stay on view alongside prints.",
              "artist-shop",
              "Visit the shop",
              "https://occupywallets.art/us",
              "Explore webshops",
              "/products/webshops",
            ],
          ].map(([title, copy, slug, label, url, more, href]) => (
            <article
              key={slug}
              className="rounded-3xl overflow-hidden border border-border bg-background/85"
            >
              <a href={url} data-work={slug} className="block p-5 group">
                <div className="-m-5 mb-5 overflow-hidden">
                  <Image
                    alt=""
                    width={960}
                    height={450}
                    priority
                    sizes="(max-width:640px) 100vw, 550px"
                    className={
                      "object-cover aspect-[2/1] w-full motion-safe:transition-transform motion-safe:group-hover:scale-105 " +
                      (slug === "artist-shop" ? "brightness-150" : "")
                    }
                    src={"/images/products/" + slug + ".webp"}
                  />
                </div>
                <h2 className="text-3xl font-bold mb-2">{title}</h2>
                <p className="mb-4">{copy}</p>
                <span className="font-semibold underline underline-offset-4">
                  {label} ↗
                </span>
              </a>
              <Link
                className="inline-block px-5 pb-5 underline underline-offset-4 text-muted-foreground"
                href={href}
              >
                {more} →
              </Link>
            </article>
          ))}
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
            <h2 className="text-3xl font-bold mb-3">
              From the lab to the screen
            </h2>
            <p className="max-w-3xl text-lg text-muted-foreground">
              Our founder,{" "}
              <Link className="underline" href="/about">
                John Winter Murphy
              </Link>
              , taught engineering and studied radiation. In{" "}
              <a
                className="underline"
                href="https://10minuteblocks.com/episodes/block-4/?cut=ten#watch"
              >
                Space Radiation
              </a>
              , he follows a particle through a spacecraft wall. You can run the
              experiment yourself at{" "}
              <a className="underline" href="https://radiation.space/">
                radiation.space
              </a>
              .
            </p>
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
