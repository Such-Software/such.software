import { ProductPreview } from "@/components/products/product-preview";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Card } from "@repo/ui/components/card";
import { AppButtons } from "@/components/store-buttons";
import { JsonLd, breadcrumbLd, softwareAppLd } from "@/components/seo/json-ld";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Suchoice: AI Decision Maker & Spin Wheel | Such Software",
  description: "Can't decide? Snap a photo and let AI read your options, spin the wheel, flip a coin, or roll 3D dice. Play in your browser, or get the app for iOS and Android.",
  alternates: { canonical: "/products/suchoice" },
  openGraph: {
    title: "Suchoice: AI Decision Maker & Spin Wheel | Such Software",
    description: "Can't decide? Snap a photo and let AI read your options, spin the wheel, flip a coin, or roll 3D dice. Play in your browser, or get the app for iOS and Android.",
    type: "website",
    images: ["/images/og/suchoice.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og/suchoice.png"],
  },
};

const features = [
  { name: "Snap & Decide", description: "Point your camera at any menu, ingredient list, label, or set of options. AI reads them and loads them into the wheel." },
  { name: "Spin the Wheel", description: "Add your own options or use the ones AI found. Spin the wheel of destiny and go with it." },
  { name: "Coin Flip", description: "Instant 50/50 decisions with a satisfying animated flip, sound effects, and confetti." },
  { name: "Dice Roll", description: "3D physics dice: d6, d8, 2d6, and d20. Shake your phone or tap to roll. Real tumbling, real numbers." },
  { name: "Decision Duel", description: "Two players, one screen. Tap near the puck to send it flying toward your opponent's goal. Speed increases every hit." },
  { name: "Adventure Mode", description: "Enter a city, spin for a random activity, and open the winner in Google Maps." },
];

export default function SuchoicePage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center bg-background text-foreground">
      <JsonLd data={breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Suchoice", path: "/products/suchoice" },
      ])} />
      <JsonLd data={softwareAppLd({
        name: "Suchoice",
        path: "/products/suchoice",
        description: "Can't decide? Snap a photo and let AI read your options, spin the wheel, flip a coin, or roll 3D dice. Play in your browser, or get the app for iOS and Android.",
        category: "LifestyleApplication",
        operatingSystem: "Web, Android, iOS",
        price: "0",
      })} />
      <Header />
      <div id="main-content" className="z-10 w-full max-w-4xl mx-auto py-20 px-4 pb-24 md:pb-20">
        <Link href="/products" className="text-sm text-muted-foreground hover:text-foreground mb-8 inline-block">
          ← Back to Products
        </Link>

        <div className="flex items-center gap-5 mb-6">
          <Image
            src="/images/products/suchoice.png"
            alt="Suchoice icon"
            width={80}
            height={80}
            className="rounded-[22%]"
          />
          <h1 className="text-3xl md:text-5xl font-bold text-pink-800 dark:text-pink-400">
            SuChoice
          </h1>
        </div>

        <div className="mb-12 grid items-center gap-6 md:grid-cols-[1.3fr_1fr]">
          <div><div className="prose dark:prose-invert max-w-none mb-5">
          <p className="text-xl text-muted-foreground leading-relaxed">
            Dinner is down to three places. Spin the wheel or put two head to head. You can also flip a coin, roll dice, or turn a menu photo into a list of choices.
          </p>
        </div>

        <div className="mb-5">
          <AppButtons slug="suchoice" />
        </div></div>
          <ProductPreview slug="suchoice" />
        </div>

        <h2 className="text-2xl font-bold mb-6">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {features.map((feature) => (
            <Card key={feature.name} className="glass-card border-pink-500/20">
              <h3 className="text-xl font-bold mb-2">{feature.name}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border">
          <h2 className="text-2xl font-bold mb-4">Legal</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/products/suchoice/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <MobileNav />
    </main>
  );
}
