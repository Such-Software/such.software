import Image from "next/image";
import { appBySlug, type AppSlug } from "@/lib/apps";

export function ProductPreview({ slug }: { slug: AppSlug }) {
  const app = appBySlug(slug);
  const reel = slug === "vegan-iq" ? slug : slug === "bloomword" ? "bloomword-hero-bat" : null;
  if (reel) {
    const base = "/showcase/reels/" + reel;
    return (
      <figure>
        <video className="w-full rounded-2xl bg-black" preload="none" controls playsInline
          muted poster={base + ".jpg"} aria-label={app.name + " silent preview"}>
          <source src={base + ".webm"} type="video/webm" />
          <source src={base + ".mp4"} type="video/mp4" />
        </video>
        <figcaption className="mt-2 text-muted-foreground">
          {slug === "bloomword" ? "Spell BAT and watch the B’s unfold into wings." : "See a round of Vegan IQ in the browser."}
        </figcaption>
      </figure>
    );
  }
  return (
    <a href={app.play} className="group relative mx-auto block w-full max-w-xs rounded-3xl border border-border bg-muted p-5">
      <Image src={app.screen} alt={app.screenAlt} width={480} height={935}
        className="mx-auto w-44 rounded-xl shadow-lg transition-transform motion-safe:group-hover:-translate-y-1" />
      <span className="mt-4 block text-center font-semibold underline underline-offset-4">Try {app.name} ↗</span>
    </a>
  );
}
