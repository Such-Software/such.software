import { notFound } from "next/navigation";
import Link from "next/link";
import { showrooms, shopNames, type Shop } from "@/lib/showrooms";
import { Store } from "@/components/products/store";
type Props = { params: Promise<{ shop: string }> };
export const generateStaticParams = () => shopNames.map((shop) => ({ shop }));
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const { shop } = await params;
  if (!shopNames.includes(shop as Shop)) notFound();
  return {
    title: showrooms[shop as Shop].name + " | Such Software store demo",
    robots: { index: false },
    alternates: { canonical: "/demos/" + shop },
  };
}
export default async function Demo({ params }: Props) {
  const { shop } = await params;
  if (!shopNames.includes(shop as Shop)) notFound();
  return (
    <main id="main-content" className="max-w-6xl mx-auto p-3 sm:p-6">
      <nav className="flex justify-between flex-wrap gap-3 py-4 font-semibold">
        <Link href="/products/webshops#samples">← All demos</Link>
        <Link href="/?from=webshops#contact">Start a project ↗</Link>
      </nav>
      <Store key={shop} shop={shop as Shop} />
    </main>
  );
}
