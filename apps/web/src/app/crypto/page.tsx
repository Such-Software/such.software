import { DataGrid } from "@repo/ui/procedural/data-grid";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ScrollReveal } from "@/components/scroll-reveal";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/seo/json-ld";
import { ProofCard } from "@/components/services/proof-card";
import { ServicesCta } from "@/components/services/services-cta";
import { pillarBySlug, faqs, borderL, type Proof } from "@/lib/services";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

// Crypto & payments is a services pillar with a page of its own. The headline, lead and
// search metadata still come from the pillar data, so /services, the home page and this
// page describe the work in the same words.
const pillar = pillarBySlug("crypto")!;

export const metadata: Metadata = {
  ...pageMetadata({
    title: pillar.metaTitle,
    description: pillar.metaDescription,
    path: "/crypto",
    socialTitle: "Cryptocurrency & Payments, Non-Custodial | Such Software",
  }),
};

const wallets: Proof[] = [
  {
    title: "Smirk Wallet",
    blurb: "A non-custodial desktop wallet and browser extension for BTC, LTC, XMR, WOW, and GRIN. One 12-word seed derives all five; keys are generated and encrypted locally. Send, receive, and tip by username on Telegram and Discord.",
    img: "/images/products/smirk-wallet.png",
    href: "/products/smirk-wallet",
    tag: "Live",
  },
  {
    title: "Hash Bags",
    blurb: "An open-source, non-custodial mobile wallet for Monero, Wownero, Bitcoin, and nine more chains, with Ledger, Trezor, and BitBox support. Keys and funds stay on the device. Android and iOS.",
    img: "/images/products/hash-bags.png",
    href: "/products/hash-bags",
    tag: "Live",
  },
];

const integration: Proof[] = [
  {
    title: "Crypto checkout",
    blurb: "Non-custodial cryptocurrency checkout for the storefronts we build and host. Payments settle straight to the merchant's own wallets, alongside card payments where the merchant stays the merchant of record.",
    img: "/images/products/occupy-wallets.png",
    href: "/products/webshops",
    tag: "Service",
  },
  {
    title: "Payments integration",
    img: "/images/products/payments.svg",
    blurb: "Stripe and other card processors, Monero and on-chain payments, and the reconciliation between them. Funds go to the merchant or the processor, never through us.",
    tag: "Service",
  },
  {
    title: "Grin BTCPay plugin", img: "/images/products/grin.svg", href: "https://github.com/Such-Software/btcpayserver-grin-plugin",
    blurb: "An open-source BTCPay Server plugin we built to accept Grin (Mimblewimble) payments, including auto-Tor invoice exchange.",
    tag: "Open source",
  },
];

const network: Proof[] = [
  {
    title: "Neroswap",
    blurb: "Live Monero, Wownero, and Bitcoin prices across six DEX and no-KYC CEX orderbooks, aggregated in real time. No accounts, no custody, no tracking.",
    img: "/images/products/neroswap.png",
    href: "/products/neroswap",
    tag: "Live",
  },
  {
    title: "wowne.ro",
    img: "/images/products/wownero.svg",
    blurb: "The Wownero hub: network stats, services, play, and experiments.",
    href: "https://wowne.ro",
    tag: "Live",
  },
  {
    title: "Wownerogue",
    blurb: "A provably-fair multiplayer roguelike at play.wowne.ro, synced to Monero and Wownero block times. Each round commits to a SHA-256 hash before play and reveals the seed after. Open source, MIT.",
    img: "/images/products/privacy-labs.png",
    href: "/products/wownerogue",
    tag: "Open source",
  },
];

const sections = [
  {
    heading: "Wallets",
    lead: "Two wallets we build and maintain. Both are non-custodial: keys are generated on the user's device, and we never hold funds.",
    items: wallets,
  },
  {
    heading: "Checkout and integration",
    lead: "Card and cryptocurrency payments for client products. The merchant or a licensed processor holds the funds.",
    items: integration,
  },
  {
    heading: "Markets and the Wownero network",
    lead: "Public tools we run for the Monero and Wownero communities.",
    items: network,
  },
];

export default function CryptoPage() {
  // The questions tagged for this pillar, most specific first: one asked only of crypto work
  // outranks one asked of every pillar.
  const cryptoFaqs = faqs
    .filter((f) => f.pillars.includes("crypto"))
    .sort((a, b) => a.pillars.length - b.pillars.length);

  return (
    <main className="relative min-h-screen flex flex-col items-center bg-background text-foreground overflow-hidden">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Cryptocurrency", path: "/crypto" },
        ])}
      />
      <JsonLd data={faqLd(cryptoFaqs.map(({ q, a }) => ({ q, a })))} />
      <DataGrid />
      <Header />

      <div id="main-content" className="z-10 w-full max-w-5xl mx-auto py-20 px-4 pb-24 md:pb-20">
        <ScrollReveal className="mb-14">
          <div className={`text-left section-container border-l-4 ${borderL[pillar.accent]}`}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Crypto &amp; payments</h1>
            <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">{pillar.lead}</p>
            <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed mt-4">
              We’ve worked in cryptocurrency since 2014. Today we build wallets, integrate payments for clients and run public tools for the Monero and Wownero communities.
            </p>
          </div>
        </ScrollReveal>

        {sections.map((section) => (
          <ScrollReveal as="section" key={section.heading} className="mb-16">
            <h2 className="text-3xl font-bold mb-2">{section.heading}</h2>
            <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed mb-6">{section.lead}</p>
            <div className="grid md:grid-cols-2 gap-6">
              {section.items.map((p) => (
                <ProofCard key={p.title} p={p} accent={pillar.accent} />
              ))}
            </div>
          </ScrollReveal>
        ))}

        <ScrollReveal as="section" className="mb-16">
          <div className="section-container border-l-4 border-l-indigo-500">
            <h2 className="text-2xl font-bold mb-6 tracking-tight">Questions</h2>
            <div className="space-y-6">
              {cryptoFaqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-lg font-bold mb-1">{f.q}</h3>
                  <p className="text-muted-foreground leading-relaxed max-w-3xl">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <ServicesCta
            title="Add crypto to what you sell"
            blurb="Tell us what you sell and how you take payments now, and we will scope the integration."
          />
        </ScrollReveal>
      </div>
      <MobileNav />
    </main>
  );
}
