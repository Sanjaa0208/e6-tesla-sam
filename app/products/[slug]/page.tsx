import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EndBanner } from "@/components/EndBanner";
import { Hero } from "@/components/Hero";
import { SectionView } from "@/components/SectionView";
import { getProduct, products } from "@/data";

type Props = { params: Promise<{ slug: string }> };

// No database → every product page is prerendered at build time (SSG).
// Unknown slugs 404 instead of rendering on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product?.name };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    // pb-22 = the 88px gap the original had between the last banner and the footer
    <div className="pb-22">
      <Hero hero={product.hero} />
      {product.sections.map((section, i) => (
        <SectionView key={i} section={section} />
      ))}
      <EndBanner end={product.end} />
    </div>
  );
}
