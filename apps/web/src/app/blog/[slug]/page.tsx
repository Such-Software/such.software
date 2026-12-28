import Image from "next/image";
import { AprilTree, JuneHorizon } from "@/components/bloomword-history";
import { BloomwordPasses } from "@/components/bloomword-passes";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import {
  StoreButtons,
  VeganIqStoreButtons,
  SuchoiceStoreButtons,
  BauhausEchoStoreButtons,
  SuchMoonLaunchStoreButtons,
  WownerogueLinks,
} from "@/components/store-buttons";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllSlugs, getPost } from "@/lib/blog";
import { pageMetadata } from "@/lib/page-metadata";
import { JsonLd, articleLd, breadcrumbLd } from "@/components/seo/json-ld";

import { BranchLayout } from "@/components/branch-layout";
import { ParticleComparison } from "@/components/particle-comparison";

function BloomwordBoards() {
  return (
    <figure className="not-prose mx-auto my-8">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {["forest", "kelp", "mushroom"].map((world) => (
          <Image
            key={world}
            src={"/images/blog/bloomword-113-" + world + ".webp"}
            alt={"An earlier Bloomword puzzle in the " + world + " environment"}
            width={540}
            height={960}
            unoptimized
            className="w-full rounded-lg last:hidden sm:last:block"
          />
        ))}
      </div>
      <figcaption className="mt-3 text-base leading-relaxed text-muted-foreground">
        Bloomword 1.1.3. The letters A, E, P, R and Y on different boards.
      </figcaption>
    </figure>
  );
}

const clipSeconds = {
  "bloomword-article-bat": 10.4,
  "bloomword-article-worlds": 10,
  "bloomword-article-owl": 10.6,
  "bloomword-article-love": 12,
  "bloomword-article-garden": 9.6,
};

function BloomwordClip({ name, caption }: { name: keyof typeof clipSeconds; caption: string }) {
  const path = "/showcase/reels/" + name;
  return (
    <figure className="not-prose mx-auto my-8">
      <video
        aria-label={caption}
        muted
        controls
        playsInline
        preload="none"
        width="960"
        height="540"
        poster={path + ".webp"}
        className="block w-full rounded-2xl bg-slate-950"
      >
        <source src={path + ".mp4"} type="video/mp4" />
        <source src={path + ".webm"} type="video/webm" />
      </video>
      <figcaption className="mt-3 text-base leading-relaxed text-muted-foreground">
        {caption} · {clipSeconds[name]} seconds, silent
      </figcaption>
    </figure>
  );
}

function GrowthComparison() {
  const path = "/showcase/reels/bloomword-growth";
  const caption = "PAYER and REPAY grow a trunk and a branch on the left and two mushroom stalks on the right.";
  return (
    <figure className="mx-auto">
      <video
        aria-label={caption}
        muted
        controls
        playsInline
        preload="none"
        width="960"
        height="540"
        poster={path + ".jpg"}
        src={path + ".mp4"}
        className="w-full rounded-2xl"
      />
      <figcaption>{caption} · 8 seconds, silent</figcaption>
    </figure>
  );
}
type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  if (post.draft) return { title: post.title, robots: { index: false, follow: false } };
  return pageMetadata({
    title: `${post.title} | Such Software Blog`,
    description: post.excerpt,
    path: `/blog/${slug}`,
    type: "article",
    // The tab wants the site name; a shared link already shows the domain, so the post's own
    // title is the whole card.
    socialTitle: post.title,
    image:
      slug === "bloomword-visitors"
        ? "/images/blog/bloomword-visitors.jpg"
        : slug === "bloomword-bat"
          ? "/images/blog/bloomword-growth.jpg"
          : slug === "radiation-space-primer"
            ? "/images/blog/photon-pair.jpg"
            : undefined,
    publishedTime: post.date || undefined,
  });
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="relative min-h-screen flex flex-col items-center bg-background text-foreground">
      <JsonLd
        data={articleLd({
          title: post.title,
          description: post.excerpt,
          slug,
          date: post.date,
        })}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${slug}` },
        ])}
      />
      <Header />
      <article
        id="main-content"
        className="z-10 w-full max-w-4xl mx-auto pt-8 px-4 pb-24 md:py-20"
      >
        <Link
          href="/blog"
          className="text-sm text-muted-foreground hover:text-emerald-600 dark:hover:text-emerald-400 md:mb-8 inline-flex items-center gap-2 transition-colors"
        >
          ← Back to Blog
        </Link>

        <div className="glass-card mt-6 max-sm:!p-5">
          <header className="mb-8 pb-6 border-b border-border">
            {post.draft && <p className="mb-2 font-semibold">Unpublished draft</p>}
            <time className="text-sm text-muted-foreground">
              {post.dateDisplay}
            </time>
            <h1 className="text-3xl md:text-4xl font-bold mt-2 [overflow-wrap:anywhere]">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-muted-foreground mt-3">{post.excerpt}</p>
            )}
          </header>

          <div className="prose dark:prose-invert max-w-none">
            <MDXRemote
              source={post.content}
              // GFM, for tables. Without it a markdown table renders as literal
              // pipe characters in a paragraph, which four published posts were
              // doing.
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
              components={{
                pre: props => <pre {...props} tabIndex={0} />,
                BloomwordClip,
                AprilTree,
                JuneHorizon,
                BloomwordPasses,
                BloomwordBoards,
                GrowthComparison,
                BranchLayout,
                ParticleComparison,
                StoreButtons,
                VeganIqStoreButtons,
                SuchoiceStoreButtons,
                BauhausEchoStoreButtons,
                SuchMoonLaunchStoreButtons,
                WownerogueLinks,
              }}
            />
          </div>
        </div>
      </article>
      <MobileNav />
    </main>
  );
}
