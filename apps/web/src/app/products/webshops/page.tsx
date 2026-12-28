import Image from "next/image";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { DemosGallery } from "@/components/products/demos-gallery";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/seo/json-ld";
import Link from "next/link";
import type { Metadata } from "next";

const DESCRIPTION =
  "We build, host, and run your online store. Explore live shops, try a sample yoga class calendar or book a coaching demo.";

export const metadata: Metadata = {
  title: "Custom Online Stores & E-Commerce | Such Software",
  description: DESCRIPTION,
  alternates: { canonical: "/products/webshops" },
  openGraph: {
    title: "Custom Online Stores & E-Commerce | Such Software",
    description: DESCRIPTION,
    type: "website",
    images: ["/images/og/webshops.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og/webshops.png"],
  },
};

const faqs = [
  {
    q: "What does it cost?",
    a: "We can quote a fixed price for a build. For selected shops we cover the build and hosting in exchange for a share of sales. We agree on terms before work starts.",
  },
  {
    q: "Who runs it once it is live?",
    a: "We do. Hosting, TLS, backups, updates, and monitoring are included, and there is nothing for you to operate. You get an admin dashboard for products and orders.",
  },
  {
    q: "How do I get paid?",
    a: "Card payments run through Stripe Connect, so you are the merchant of record and money settles directly to you. Cryptocurrency payments land straight in your own wallet: we never take custody of your funds.",
  },
  {
    q: "Can I sell services or appointments?",
    a: "Yes. Appointment items get a booking calendar on the product page, themed to match the rest of the shop, with no shipping step. Classes, sessions, consultations, and passes all work.",
  },
  {
    q: "Can I sell merch without holding inventory?",
    a: "Yes. Printful handles print-on-demand and dropship fulfillment, so orders route to production and ship on their own.",
  },
  {
    q: "What about sales tax?",
    a: "We can configure tax calculation at checkout for the places where you sell.",
  },
  {
    q: "Do I own my data?",
    a: "Yes. Your customer list, catalog, and order history are yours outright, and you can take them with you. There is no lock-in.",
  },
  {
    q: "Can you move my existing store over?",
    a: "Yes. We migrate catalogs, customers, and order history from Shopify, WooCommerce, and others.",
  },
];

export default function WebshopsPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center bg-background text-foreground">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Custom Online Stores", path: "/products/webshops" },
        ])}
      />
      <JsonLd data={faqLd(faqs)} />
      <Header />
      <div
        id="main-content"
        className="z-10 w-full max-w-5xl mx-auto pt-6 px-4 pb-24 md:pb-20"
      >
        <Link
          href="/products"
          className="text-sm text-muted-foreground hover:text-foreground mb-8 inline-block"
        >
          ← Back to Products
        </Link>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">
          Sell your work. Book your time.
        </h1>
        <p className="text-xl max-w-2xl text-muted-foreground mb-6">
          We build and run online shops for artists, game studios and people who
          sell their time. You manage the catalog, orders and schedule.
        </p>
        <div className="flex flex-wrap gap-3 mb-10">
          <Link
            href="/demos/yoga"
            className="rounded-full px-6 py-3 font-semibold bg-emerald-900 text-white hover:bg-emerald-800"
          >
            Try booking a class →
          </Link>
          <Link
            href="/?from=webshops#contact"
            className="rounded-full px-6 py-3 font-semibold border border-current"
          >
            Discuss a shop
          </Link>
        </div>
        <section className="grid gap-6 md:grid-cols-2 mb-12">
          <div>
            <h2 className="text-2xl font-bold mb-2">What you pay for</h2>
            <p>Ask for a fixed build price. For selected shops we can cover the build and hosting in exchange for a share of sales. We agree on the split and what counts as a sale before we start.</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">What you keep</h2>
            <p>You set prices and availability. You can export your catalog, customers, and orders. We run the servers, monitor the shop, and handle backups and updates.</p>
          </div>
        </section>
        <h2 className="text-3xl font-bold mb-4">Open for business</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-14">
          {[
            [
              "Occupy Wallets",
              "Artist shop",
              "An original can sell only once. Occupy Wallets keeps sold work on display so collectors can still explore the artist’s catalog and find prints.",
              "https://occupywallets.art/us",
              "camera-man",
            ],
            [
              "Bauhaus Echo",
              "Studio shop",
              "See the tiles from our memory game printed across a whole hoodie.",
              "https://shop.bauhausecho.com/us",
              "crypto-hoodie",
            ],
            [
              "Vegan IQ",
              "Studio shop",
              "Eligible items include Premium. Guests get a voucher they can give away.",
              "https://shop.veganiq.site/us",
              "orchard",
            ],
          ].map(([title, tag, copy, url, photo]) => (
            <a
              key={title}
              href={url}
              className="rounded-2xl border border-border p-5 hover:border-current"
            >
              <Image
                src={"/images/products/" + photo + ".webp"}
                width={630}
                height={450}
                sizes="(min-width:640px) 290px, 85vw"
                className="rounded-xl w-full aspect-[4/3] object-contain bg-stone-100 mb-4"
                alt=""
              />
              <p className="text-muted-foreground mb-3">{tag}</p>
              <h3 className="text-xl font-bold mb-2 underline underline-offset-4">
                {title} ↗
              </h3>
              <p>{copy}</p>
            </a>
          ))}
        </div>
        <section id="samples" className="scroll-mt-28 mb-14">
          <h2 className="text-3xl font-bold mb-3">Try a shop</h2>
          <p className="mb-5 max-w-2xl text-lg">
            Move a yoga booking to another day or find half an hour with a
            coach. These interactive examples use sample schedules and products.
            Nothing gets reserved or charged.
          </p>
          <DemosGallery />
        </section>
        <h2 className="text-3xl font-bold mb-3">What we set up</h2>
        <p className="max-w-3xl mb-4">
          Your colors, type and photography carry from the catalog through
          checkout. For appointments, we set up staff hours, class sizes and
          breaks between sessions. A customer booking a call skips shipping
          altogether.
        </p>
        <p className="max-w-3xl mb-10">
          We build the storefront in Next.js and manage orders in Medusa.
          Tell us what you sell, how you fulfill orders, and what you use today.
        </p>
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Questions</h2>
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

        <div className="text-center">
          {/* /#contact, not /contact: the latter is a 307 redirect hop. */}
          <Link
            href="/?from=webshops#contact"
            className="inline-block bg-emerald-900 text-white px-6 py-3 rounded-full"
          >
            Start a project
          </Link>
          <p className="text-sm text-muted-foreground mt-6">
            See also our{" "}
            <Link
              href="/services"
              className="text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              development services
            </Link>{" "}
            and{" "}
            <Link
              href="/products/custom-websites"
              className="text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              custom web apps
            </Link>
            .
          </p>
        </div>
      </div>
      <MobileNav />
    </main>
  );
}
