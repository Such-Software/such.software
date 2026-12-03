import { Card } from "@repo/ui/components/card";
import Link from "next/link";
import { primaryPillars, secondaryPillars, pillarHref, borderL, hoverBorder } from "@/lib/services";

// The pillar cards, each linking to its page. Used as the hub's primary nav and, with
// `exclude`, as the "explore the rest" block on a subpage. The client work leads; a
// secondary pillar (education) follows as one quieter row, so it stays findable without
// reading as a fourth equal line of business.
export function PillarCards({ exclude, heading }: { exclude?: string; heading?: string }) {
  const primary = primaryPillars.filter((p) => p.slug !== exclude);
  const secondary = secondaryPillars.filter((p) => p.slug !== exclude);
  // Under their own heading the cards are a level below it; with none (the hub, where they
  // follow the page title directly) they are the section headings themselves.
  const CardHeading = heading ? "h3" : "h2";
  return (
    <div>
      {heading && <h2 className="text-2xl font-bold mb-6">{heading}</h2>}
      <div className={`grid gap-6 ${primary.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
        {primary.map((p) => (
          <Link key={p.slug} href={pillarHref(p)} className="group block h-full">
            <Card className={`glass-card h-full !p-7 text-left border-l-4 ${borderL[p.accent]} transition-colors ${hoverBorder[p.accent]}`}>
              <CardHeading className="text-xl font-bold mb-2 text-foreground">{p.title}</CardHeading>
              <p className="text-base text-muted-foreground leading-relaxed">{p.card}</p>
              <span className="mt-3 inline-block text-sm font-medium text-foreground group-hover:underline">
                Explore {p.label} →
              </span>
            </Card>
          </Link>
        ))}
      </div>
      {secondary.map((p) => (
        <Link key={p.slug} href={pillarHref(p)} className="group block mt-6">
          <Card className={`glass-card !p-7 text-left border-l-4 ${borderL[p.accent]} transition-colors ${hoverBorder[p.accent]}`}>
            <CardHeading className="text-lg font-bold mb-1 text-foreground">Also from the studio: {p.title.toLowerCase()}</CardHeading>
            <p className="text-base text-muted-foreground leading-relaxed">{p.card}</p>
            <span className="mt-3 inline-block text-sm font-medium text-foreground group-hover:underline">
              Explore {p.label} →
            </span>
          </Card>
        </Link>
      ))}
    </div>
  );
}
