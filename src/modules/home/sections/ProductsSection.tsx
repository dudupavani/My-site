"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { products } from "@/src/modules/products/catalog";

const categories: Record<(typeof products)[number]["slug"], string> = {
  "ia-foto-estudio": "Fotografia",
  "cardapio-inteligente": "Alimentação",
  pomake: "Conteúdo",
  ctcheck: "Logística",
};

function track(event: string, product?: string) {
  const target = window as Window & { dataLayer?: Record<string, unknown>[] };
  (target.dataLayer ??= []).push({ event, product, placement: "home" });
}

export function ProductsSection() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!section.current || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        track("product_showcase_view");
        observer.disconnect();
      }
    });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="produtos"
      ref={section}
      aria-labelledby="products-title"
      className="bg-[#131313] px-3 py-12 text-white sm:px-[1.65vw] md:py-16"
    >
      <h2 id="products-title" className="sr-only">
        Produtos que construí
      </h2>
      <div className="grid md:grid-cols-2">
        {products.map((product) => (
          <Link
            key={product.slug}
            href={`/produtos/${product.slug}`}
            scroll={false}
            onClick={() => track("product_open", product.slug)}
            className="group relative isolate flex aspect-[1.64] min-w-0 flex-col justify-between overflow-hidden bg-[#292824] p-[clamp(1rem,1.45vw,3rem)] focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            <Image
              src={
                product.slug === "ia-foto-estudio"
                  ? "/images/vitrine/ia-foto-estudio-mockup.webp"
                  : product.image
              }
              alt=""
              fill
              sizes="(min-width: 768px) 49vw, 100vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-black/75 via-black/5 to-black/25"
            />
            <div className="relative flex items-start justify-between gap-3">
              <span className="bg-[#f7f6f3] px-[.7em] py-[.32em] text-[clamp(.75rem,.85vw,1.75rem)] leading-tight text-[#171717]">
                {categories[product.slug]}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-[clamp(1.25rem,1.4vw,2.75rem)] drop-shadow-md"
              />
            </div>
            <h3 className="relative text-[clamp(1.65rem,1.95vw,4rem)] leading-none tracking-[-0.055em]">
              {product.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
