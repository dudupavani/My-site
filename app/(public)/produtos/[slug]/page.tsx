import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { products } from "@/src/modules/products/catalog";
import { ProductDetail } from "@/src/modules/products/ProductDetail";
import {
  productMetadata,
  resolveProduct,
  type ProductRouteProps,
} from "@/src/modules/products/product-route";

export const generateMetadata = productMetadata;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export default async function ProductPage(props: ProductRouteProps) {
  const product = await resolveProduct(props);
  return (
    <>
      <nav
        aria-label="Navegação de produtos"
        className="-mb-px bg-[#0f0d0a] px-[clamp(1.25rem,4vw,3rem)] pt-5 pb-px"
      >
        <div className="mx-auto max-w-7xl">
          <Link
            href="/#produtos"
            className="inline-flex items-center gap-2 min-h-11 font-medium text-[#f4efe6] hover:underline"
          >
            <ArrowLeft aria-hidden="true" size={18} /> Voltar à página inicial
          </Link>
        </div>
      </nav>
      <ProductDetail product={product} />
    </>
  );
}
