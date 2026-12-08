"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { products } from "@/src/modules/products/catalog";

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
      className="bg-[#191916] px-6 py-20 text-[#f5f1e8] sm:px-10 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-5 border-t border-[#79715e] pt-8 md:mb-16 md:flex-row md:items-end md:justify-between">
          <h2
            id="products-title"
            className="max-w-xl text-5xl font-light tracking-[-0.055em] md:text-7xl"
          >
            Produtos que construí<span className="text-[#b29c72]">.</span>
          </h2>
          <p className="max-w-xs text-base leading-relaxed text-[#c6c4b9]">
            Projetos autorais em fotografia, conteúdo e operações.
          </p>
        </div>
        <div className="divide-y divide-[#49463e] border-y border-[#49463e]">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={"/produtos/" + product.slug}
              scroll={false}
              onClick={() => track("product_open", product.slug)}
              className="group grid items-center gap-x-8 gap-y-2 py-6 focus-visible:outline-2 focus-visible:outline-[#cabb95] sm:grid-cols-[minmax(10rem,1fr)_2fr]"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#2d2d28] sm:row-span-2">
                <Image
                  src={
                    product.slug === "ia-foto-estudio"
                      ? "/images/vitrine/ia-foto-estudio-mockup.webp"
                      : product.image
                  }
                  alt={
                    product.slug === "ia-foto-estudio"
                      ? "Mockup do editor em um notebook ao lado de fotos impressas"
                      : product.alt
                  }
                  fill
                  sizes="(min-width: 1280px) 365px, (min-width: 640px) 33vw, 100vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.025]"
                />
              </div>
              <div className="mt-3 flex items-center sm:mt-0 justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#ccba94]">{product.audience}</p>
                  <h3 className="mt-2 text-3xl tracking-[-0.04em] sm:text-4xl">{product.name}</h3>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-11 shrink-0 rounded-full border border-[#746e60] p-2.5 group-hover:bg-[#34342d]"
                />
              </div>
              <p className="max-w-lg text-lg leading-relaxed text-[#c6c4b9]">{product.promise}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
