"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { products } from "@/src/modules/products/catalog";
import { Badge } from "@/src/shared/ui/primitives/Badge";

// No celular o destaque sai da hero e vira um bloco escuro logo abaixo dela.
const glass =
  "rounded-[clamp(10px,0.85vw,16px)] hero:bg-[rgb(28_20_12/0.44)] hero:backdrop-blur-[22px] hero:backdrop-saturate-125";
const arrow =
  "grid h-9 w-[34px] cursor-pointer place-items-center opacity-80 transition-[opacity,scale] duration-200 hover:opacity-100 active:scale-88 max-hero:size-11";

function trackOpen(product: string) {
  const target = window as Window & { dataLayer?: Record<string, unknown>[] };
  (target.dataLayer ??= []).push({ event: "product_open", product, placement: "home_hero" });
}

export function HeroProducts() {
  const [{ current, previous }, setSlide] = useState<{
    current: number;
    previous: number | null;
  }>({ current: 0, previous: null });
  const product = products[current];

  // As outras fotos só baixam depois da página, para não pesar na primeira dobra.
  const [pageLoaded, setPageLoaded] = useState(false);
  useEffect(() => {
    const ready = () => setPageLoaded(true);
    if (document.readyState !== "complete") {
      window.addEventListener("load", ready, { once: true });
      return () => window.removeEventListener("load", ready);
    }
    const timer = window.setTimeout(ready);
    return () => window.clearTimeout(timer);
  }, []);

  const move = (step: number) =>
    setSlide((slide) => ({
      current: (slide.current + step + products.length) % products.length,
      previous: slide.current,
    }));

  const linkProps = {
    href: `/produtos/${product.slug}`,
    scroll: false,
    onClick: () => trackOpen(product.slug),
  };

  return (
    <section
      aria-label="Meus produtos"
      className="absolute top-[clamp(104px,15.5vh,180px)] right-5 md:right-8 xl:right-14 2xl:right-18 left-[64%] grid animate-[rise-in_1.2s_1.05s_var(--ease-out-expo)_both] grid-cols-[1fr_1fr] gap-[clamp(6px,0.6vw,12px)] max-hero:static max-hero:mt-3 max-hero:flex max-hero:flex-col max-hero:rounded-[clamp(18px,1.5vw,28px)] max-hero:bg-ink max-hero:p-3"
    >
      <div
        className={`flex flex-col hero:p-[clamp(14px,1.15vw,24px)] max-hero:px-1.5 max-hero:pt-4 max-hero:pb-1 ${glass}`}
      >
        <p className="text-[11px] text-gold-500 font-medium uppercase tracking-widest">
          Meus produtos
        </p>
        <div aria-live="polite">
          <div
            key={product.slug}
            className={
              previous === null ? undefined : "animate-[rise-in_600ms_var(--ease-out-expo)_both]"
            }
          >
            <p className="mt-[clamp(14px,1.4vw,28px)] text-[clamp(19px,1.5vw,30px)] leading-[1.2] tracking-[-0.01em] font-semibold text-balance max-hero:text-2xl">
              {product.name}
            </p>
            <p className="mt-[0.6em] text-[clamp(14.5px,1.03vw,20px)] leading-normal font-normal text-white/60 max-hero:text-base">
              {product.promise}
            </p>
            <Badge variant="gold-dark" size="sm" className="mt-3">
              {product.category}
            </Badge>
          </div>
        </div>
        <div className="flex items-center justify-between mt-auto pt-3.5">
          <Link
            {...linkProps}
            aria-label={`Ver projeto ${product.name}`}
            className=" px-2 py-1 text-xs rounded-sm transition-colors duration-250 bg-zinc-950/30 hover:bg-zinc-950/70 hover:text-gold-400"
          >
            Ver projeto
          </Link>
          <div className="flex hero:-mr-2">
            <button
              type="button"
              aria-label="Produto anterior"
              className={arrow}
              onClick={() => move(-1)}
            >
              <ArrowLeft aria-hidden="true" strokeWidth={1.6} className="size-[19px]" />
            </button>
            <button
              type="button"
              aria-label="Próximo produto"
              className={arrow}
              onClick={() => move(1)}
            >
              <ArrowRight aria-hidden="true" strokeWidth={1.6} className="size-[19px]" />
            </button>
          </div>
        </div>
      </div>

      <Link
        {...linkProps}
        tabIndex={-1}
        aria-hidden="true"
        className={`block aspect-4/5 max-hero:-order-1 ${glass}`}
      >
        {/* A próxima imagem abre por cima da anterior. */}
        <span className="relative block h-full overflow-hidden rounded-xl">
          {products.map((item, index) =>
            pageLoaded || index === current || index === previous ? (
              <Image
                key={item.slug}
                src={item.portrait}
                alt=""
                fill
                sizes="(min-width: 821px) 34vw, 100vw"
                loading="eager"
                fetchPriority={index === current ? "high" : "low"}
                className="z-0 [clip-path:inset(0_0_0_100%)] data-[state=current]:z-2 data-[state=current]:transition-[clip-path] data-[state=current]:duration-900 data-[state=current]:ease-out-expo data-[state=current]:[clip-path:inset(0)] data-[state=previous]:z-1 data-[state=previous]:[clip-path:inset(0)]"
                data-state={
                  index === current ? "current" : index === previous ? "previous" : undefined
                }
              />
            ) : null
          )}
        </span>
      </Link>
    </section>
  );
}
