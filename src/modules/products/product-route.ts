import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "./catalog";

export type ProductRouteProps = { params: Promise<{ slug: string }> };

export async function resolveProduct({ params }: ProductRouteProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return product;
}

export async function productMetadata(props: ProductRouteProps): Promise<Metadata> {
  const product = await resolveProduct(props);
  const title = `${product.name} | Eduardo Pavani`;
  const url = `/produtos/${product.slug}`;
  return {
    title,
    description: product.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "Eduardo Pavani",
      title,
      url,
      description: product.description,
      images: [product.image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: product.description,
      images: [product.image],
    },
  };
}
