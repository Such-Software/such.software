import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Card } from "@repo/ui/components/card";
import Link from "next/link";
import Image from "next/image";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

// Copy is taken from the show's own site (10minuteblocks, site/lib/meta.ts, site/app/layout.tsx,
// the about page and the lineup), and the icon and share card are the accepted brand delivery
// 2026-11-14-chain-brand-v1 as delivered: the 256 px main-mark favicon and the site share card.
// The name is written "10 Minute Blocks"; the ten is never spelled out in writing.

const SITE = "https://10minuteblocks.com";
const YOUTUBE = "https://www.youtube.com/@10minuteblocks";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "10 Minute Blocks: A Show in Ten-Minute Blocks | Such Software",
    description:
      "10 Minute Blocks is a show from Such Software in ten-minute blocks: the history of money, proof of work, founders on how they started, and the things that trip people up. Every block has its chapters and full transcript.",
    path: "/products/10-minute-blocks",
    image: "/images/og/10-minute-blocks.png",
    socialTitle: "10 Minute Blocks: A Show in Ten-Minute Blocks",
    socialDescription:
      "The history of money, proof of work, founders on how they started, and the things that trip people up. Presented by Such Software.",
  }),
  keywords: [
    "10 minute blocks",
    "video series",
    "founder interviews",
    "cryptocurrency explained",
    "proof of work",
    "history of money",
  ],
};

const faqs = [
  {
    q: "What is 10 Minute Blocks?",
    a: "A show in ten-minute blocks, presented by Such Software. Every episode is a block: about ten minutes on one subject, cut from a longer talk or conversation.",
  },
  {
    q: "What if I want more than ten minutes?",
    a: "The full talk or conversation sits beside each block, with chapters and a complete transcript, for anyone who wants the rest.",
  },
  {
    q: "Where do I find it?",
    a: "On 10minuteblocks.com: every block with its chapters, sources and full transcript.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CreativeWorkSeries",
  name: "10 Minute Blocks",
  url: SITE,
  description:
    "A show in ten-minute blocks: the history of money, proof of work, founders on how they started, and the things that trip people up.",
  author: { "@type": "Organization", name: "Such Software" },
  publisher: { "@type": "Organization", name: "Such Software" },
};

const series = [
  {
    title: "Mental Blocks",
    body: "The things that trip people up, and how to get past them: money, technology, and the mind.",
  },
  {
    title: "Founder's Blocks",
    body: "People who started something, telling how they did it in their own words.",
  },
];

const lineup = [
  { n: "00", title: "The History of Money", slug: "block-0" },
  { n: "01", title: "Proof of work, three ways", slug: "block-1" },
  { n: "02", title: "What do you charge?", series: "Founder's Blocks", slug: "founders-blocks-1" },
  { n: "03", title: "Where's your crypto safest?", series: "Mental Blocks", slug: "mental-blocks-1" },
];

export default function TenMinuteBlocksPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center bg-background text-foreground">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "10 Minute Blocks", path: "/products/10-minute-blocks" },
        ])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <JsonLd data={faqLd(faqs)} />
      <Header />
      <div
        id="main-content"
        className="z-10 w-full max-w-4xl mx-auto py-20 px-4 pb-24 md:pb-20"
      >
        <Link
          href="/products"
          className="text-sm text-muted-foreground hover:text-foreground mb-8 inline-block"
        >
          ← Back to Products
        </Link>

        <div className="flex items-center gap-4 mb-2">
          <Image
            src="/images/products/10-minute-blocks.png"
            alt="10 Minute Blocks icon"
            width={64}
            height={64}
            className="rounded-[22%]"
          />
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-emerald-700 dark:text-emerald-400 leading-none">
              10 Minute Blocks
            </h1>
          </div>
        </div>
        <p className="text-base text-muted-foreground mb-6">
          A show in ten-minute blocks.
        </p>

        <div className="prose dark:prose-invert max-w-none mb-12">
          <p className="text-xl text-muted-foreground leading-relaxed">
            10 Minute Blocks is our show in short blocks you can finish: the
            history of money, proof of work, founders on how they started, and
            the things that trip people up, from crypto custody to burnout.
            Every block comes with its chapters and full transcript. Its home
            is{" "}
            <a
              href={SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              10minuteblocks.com
            </a>
            .
          </p>
        </div>

        <h2 className="text-2xl font-bold mb-6">The series</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {series.map((s) => (
            <Card key={s.title} className="glass-card border-emerald-500/20">
              <h3 className="text-lg font-bold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.body}</p>
            </Card>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-6">Watch the latest blocks</h2>
<div className="grid sm:grid-cols-2 gap-4 mb-6">{[[4,"Space Radiation"],[5,"How Big Is Big Enough?"]].map(([n,title])=><div className="p-5 border rounded-xl" key={n}><p>Block {n}</p><h3 className="text-xl font-bold mb-3">{title}</h3>
<div className="flex gap-4 flex-wrap">{["ten","full"].map(c=><a key={c} className="py-2 underline" href={SITE+"/episodes/block-"+n+"/?cut="+c+"#watch"}>{c==="ten"?"10-minute cut":"Full episode"}</a>)}</div></div>)}</div>
<p className="mb-10">Follow Block 4 into <a className="underline" href="https://radiation.space/">radiation.space</a> or try the <a className="underline" href="https://barnsandneutrons.com/">Barns &amp; Neutrons beam bench</a>.</p>
<h2 className="text-2xl font-bold mb-6">The first blocks</h2>
        <div className="section-container border-l-4 border-emerald-500 mb-12">
          <ul className="space-y-2 text-muted-foreground">
            {lineup.map((b) => (
              <li key={b.n}>
                <strong className="font-mono">Block {b.n}:</strong>{" "}
                <a
                  href={`${SITE}/episodes/${b.slug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  {b.title}
                </a>
                {b.series ? <span> ({b.series})</span> : null}
              </li>
            ))}
          </ul>
        </div>

        <h2 className="text-2xl font-bold mb-6">FAQ</h2>
        <div className="space-y-6 mb-12">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-bold mb-1 text-emerald-700 dark:text-emerald-400">
                {f.q}
              </h3>
              <p className="text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
          <Link
            href="/products"
            className="hover:text-foreground transition-colors"
          >
            All Products
          </Link>
          <span>•</span>
          <a
            href={SITE}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            10minuteblocks.com
          </a>
          <span>•</span>
          <a
            href={YOUTUBE}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            YouTube
          </a>
        </div>
      </div>
      <MobileNav />
    </main>
  );
}
