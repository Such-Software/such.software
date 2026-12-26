import Link from "next/link";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Le Morte Darthur | Such Software",
  description:
    "A playable tale from Sir Thomas Malory. Watch the ride by moonlight and a fight by the fire in our preview of The Kitchen Knight.",
  image: "/images/blog/moonlight-ride.jpg",
  path: "/products/le-morte-darthur",
});

const shots = [
  ["ride", "A company of riders crosses a ridge under a full moon."],
  ["fight", "Two fighters trade blows beside a campfire."],
];

export default function Arthur() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Header />
      <article
        id="main-content"
        className="relative mx-auto max-w-4xl px-4 pt-12 pb-28"
      >
        <Link className="inline-block py-3 underline" href="/products#stories">
          ← Stories and science
        </Link>
        <p className="mt-6 text-sm uppercase font-bold tracking-widest text-amber-800 dark:text-amber-300">
          Part I · Book VII
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold mt-2">
          Le Morte Darthur
        </h1>
        <h2 className="font-serif italic text-3xl mt-4">The Kitchen Knight</h2>
        <p className="mt-5 text-lg max-w-2xl">
          A stranger comes to King Arthur’s court and asks for a year’s food and
          drink. He spends the year in the kitchen. When a lady comes looking
          for a knight to rescue her sister, he asks for the job.
        </p>
        <a href="https://play.lemortedarthur.com/" className="mt-5 inline-block rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground">
          Play Part I
        </a>
        {shots.map(([id, description], i) => (
          <section key={id} className="mt-8">
            {i === 1 && (
              <p className="text-lg max-w-2xl mb-6">
                She wanted one of the great knights of the Round Table. Now she
                has to ride with the kitchen boy. He has until the first fight
                to make a good impression.
              </p>
            )}
            <video
              muted
              playsInline
              controls
              preload="none"
              width="960"
              height="540"
              className="w-full rounded-2xl bg-slate-950"
              poster={`/showcase/reels/arthur-${id}-book7.jpg`}
              src={`/showcase/reels/arthur-${id}-book7.mp4`}
              aria-label={description}
            />
            <p className="mt-2 text-muted-foreground">
              {description} Silent preview.
            </p>
          </section>
        ))}
        <p className="mt-8 text-lg max-w-2xl">
          We’re adapting Sir Thomas Malory’s stories into illustrated scenes you
          can read, watch and play. Take the controls in a fight, or let the story play out while you read.
        </p>
      </article>
      <MobileNav />
    </main>
  );
}
