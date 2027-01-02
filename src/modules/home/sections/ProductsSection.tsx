"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { products } from "@/src/modules/products/catalog";
import { Badge } from "@/src/shared/ui/primitives/Badge";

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
      className="bg-zinc-900 px-4 py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-[1900px] 2xl:max-w-7xl">
        <h2
          id="products-title"
          className="text-4xl leading-[1.2] font-semibold text-white tracking-tight sm:text-5xl mx-auto text-center"
        >
          Meus produtos
        </h2>
        <ul className="mt-10 grid gap-x-8 gap-y-4 sm:mt-14 md:grid-cols-2 md:gap-6">
          {products.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/produtos/${product.slug}`}
                scroll={false}
                onClick={() => track("product_open", product.slug)}
                className="group block rounded-3xl focus-visible:outline-2 p-3 bg-zinc-950/50 focus-visible:outline-offset-8 focus-visible:outline-gold-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-950">
                  <Badge variant="gold-light" size="sm" className="absolute bottom-4 right-4 z-10">
                    {product.category}
                  </Badge>
                  <Image
                    src={product.thumb ?? product.image}
                    alt=""
                    fill
                    sizes="(min-width: 1536px) 624px, (min-width: 768px) 48vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.025]"
                  />
                </div>
                <div className="px-3 pt-6 pb-4">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-medium lg:text-2xl">{product.name}</h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-7 shrink-0 text-zinc-600 transition-colors group-hover:text-gold-400"
                    />
                  </div>
                  <p className="mt-1 max-w-[44ch] text-base text-pretty text-zinc-400">
                    {product.promise}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
