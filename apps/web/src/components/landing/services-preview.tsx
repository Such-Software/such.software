import { Card } from "@repo/ui/components/card";
import Link from "next/link";
import { pillarBySlug, pillarHref, secondaryPillars, type Pillar } from "@/lib/services";

// The "What We Do" cards on the home page: the three lines of client work, each linking to
// its page. The destination comes from the pillar data, so a pillar that moves (crypto now
// lives at /crypto) cannot leave this pointing at its old address.
const previews: { slug: Pillar["slug"]; title: string; body: string }[] = [
  {
    slug: "commerce",
    title: "Commerce & Hosting",
    body: "Headless storefronts on Medusa and Next.js, built fast and hosted on our own infrastructure. Stripe Connect with a revenue-share model: you stay the merchant of record, and crypto settles straight to your own wallets.",
  },
  {
    slug: "games",
    title: "Custom App Development",
    body: "Web and mobile apps built to spec, from one codebase where it fits. Accessibility is engineered in from the first commit and audited against WCAG 2.2 AA, so the app works for every customer you have.",
  },
  {
    slug: "crypto",
    title: "Crypto & Payment Integration",
    body: "Software and integration for multi-currency checkout and non-custodial crypto payments, in production since 2014. You or a licensed provider hold the funds; we never take custody.",
  },
];

export function ServicesPreview() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 mt-8 mb-16 relative z-10">
      <div className="text-left mb-8 section-container border-l-4 border-l-emerald-500">
        <h2 className="text-3xl font-bold mb-3 tracking-tight">What We Do</h2>
        <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
          We build and host online stores, develop apps to spec, and integrate crypto and
          card payments. We handle your project end to end, from architecture to deployment,
          and we run our own products on the same stack.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {previews.map((p) => {
          const pillar = pillarBySlug(p.slug);
          if (!pillar) return null;
          return (
            <Link key={p.slug} href={pillarHref(pillar)} className="group block h-full">
              <Card className="glass-card h-full hover:border-indigo-500/40 text-left transition-colors">
                <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                <p className="text-base text-muted-foreground leading-relaxed">{p.body}</p>
                <span className="mt-3 inline-block text-sm font-medium text-foreground group-hover:underline">
                  Learn more →
                </span>
              </Card>
            </Link>
          );
        })}
      </div>

      {secondaryPillars.map((p) => (
        <p key={p.slug} className="mt-6 text-left text-base text-muted-foreground">
          Our founder also teaches radiation science and GEANT4.{" "}
          <Link href={pillarHref(p)} className="font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors">
            Education &amp; science
          </Link>
        </p>
      ))}
    </div>
  );
}
