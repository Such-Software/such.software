import Image from "next/image";
import Link from "next/link";
import { Tractor, ArrowUpRight } from "lucide-react";

export type ProductSection = {
  id: string;
  heading: string;
  items: { title: string; description: string; icon?: string; href?: string }[];
};

export function ProductsGrid({ sections }: { sections: ProductSection[] }) {
  return (
    <>
      <nav
        aria-label="Portfolio sections"
        className="flex justify-center gap-2 flex-wrap mb-12"
      >
        {sections.map((s) => (
          <a
            key={s.id}
            className="rounded-full border border-border px-4 py-3 font-semibold hover:border-current"
            href={"#" + s.id}
          >
            {s.heading}
          </a>
        ))}
      </nav>
      {sections.map(({ id, heading, items }) => (
        <section
          key={id}
          id={id}
          aria-labelledby={id + "-heading"}
          className="scroll-mt-28 mb-14"
        >
          <h2
            id={id + "-heading"}
            className="text-3xl font-bold tracking-tight mb-5"
          >
            {heading}
          </h2>
          <div
            className={`grid gap-4 sm:grid-cols-2 ${items.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}
          >
            {items.map(({ icon, title, description, href }) => {
              const body = (
                <>
                  <div className="flex items-center gap-3">
                    {icon ? (
                      <Image
                        src={icon}
                        width={52}
                        height={52}
                        unoptimized
                        alt=""
                        className="h-[52px] w-[52px] shrink-0 rounded-xl object-contain"
                      />
                    ) : (
                      <Tractor
                        className="shrink-0 p-2 rounded-xl bg-green-500/15 text-green-800 dark:text-green-300"
                        size={52}
                        aria-hidden
                      />
                    )}
                    <h3 className="text-xl font-bold leading-tight min-w-0">
                      {title}
                    </h3>
                    {href && (
                      <ArrowUpRight
                        aria-hidden
                        size={20}
                        className="ml-auto shrink-0 text-muted-foreground group-hover:text-foreground"
                      />
                    )}
                  </div>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </>
              );
              const card = "block rounded-2xl border border-border p-5 bg-card";
              return href ? (
                <Link
                  key={title}
                  href={href}
                  className={
                    card +
                    " group hover:border-emerald-500 focus-visible:border-emerald-500"
                  }
                >
                  {body}
                </Link>
              ) : (
                <article key={title} className={card}>
                  {body}
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
