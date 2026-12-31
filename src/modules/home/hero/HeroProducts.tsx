"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/src/modules/products/catalog";

// No celular os dois blocos dividem um único cartão, com o vidro no <section>.
const glass =
  "rounded-[clamp(10px,0.85vw,16px)] hero:bg-[rgb(28_20_12/0.44)] hero:backdrop-blur-[22px] hero:backdrop-saturate-125";
const arrow =
  "grid h-9 w-[34px] cursor-pointer place-items-center opacity-80 transition-[opacity,scale] duration-200 hover:opacity-100 active:scale-88 max-hero:h-full max-hero:min-h-12 max-hero:w-[46px]";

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
    <section aria-label="Meus produtos" className="absolute top-[clamp(104px,15.5vh,180px)] right-(--pad) left-[64%] grid animate-[rise-in_1.2s_1.05s_var(--ease-out-expo)_both] grid-cols-[1fr_1fr] gap-[clamp(6px,0.6vw,12px)] max-hero:inset-x-2.5 max-hero:top-auto max-hero:bottom-2.5 max-hero:flex max-hero:h-23 max-hero:gap-0 max-hero:rounded-[14px] max-hero:bg-[rgb(58_44_28/0.5)] max-hero:backdrop-blur-[22px]">
      <div
        className={`flex flex-col hero:min-h-[clamp(230px,19.5vw,400px)] hero:p-[clamp(14px,1.15vw,24px)] max-hero:relative max-hero:min-w-0 max-hero:flex-1 max-hero:justify-center max-hero:pr-13 max-hero:pl-1.5 ${glass}`}
      >
        <p className="text-[clamp(13px,0.88vw,17px)] text-gold-200 max-hero:hidden">Meus produtos</p>
        <div aria-live="polite">
          <div key={product.slug} className={
              previous === null
                ? undefined
                : "animate-[rise-in_600ms_var(--ease-out-expo)_both]"
            }>
            <p className="mt-[clamp(14px,1.4vw,28px)] text-[clamp(19px,1.5vw,30px)] leading-[1.2] tracking-[-0.01em] text-balance max-hero:mt-0 max-hero:text-[16.5px] max-hero:whitespace-nowrap">
              {product.name}
            </p>
            <p className="mt-[0.6em] text-[clamp(14.5px,1.03vw,20px)] leading-normal font-light text-cream/88 max-hero:mt-[3px] max-hero:text-[13.5px] max-hero:leading-[1.35]">
              {product.promise}
            </p>
          </div>
        </div>
        <Link
          {...linkProps}
          aria-label={`Ver projeto ${product.name}`}
          className="absolute inset-0 hero:hidden"
        />
        <div className="flex items-center justify-between hero:mt-auto hero:pt-3.5 max-hero:absolute max-hero:inset-y-0 max-hero:right-1">
          <Link
            {...linkProps}
            aria-label={`Ver projeto ${product.name}`}
            className="border-b border-gold-200/50 pb-0.5 text-[clamp(14px,1vw,19px)] transition-colors duration-250 hover:border-gold-200 hover:text-gold-200 max-hero:hidden"
          >
            Ver projeto
          </Link>
          <div className="flex hero:-mr-2">
            <button
              type="button"
              aria-label="Produto anterior"
              className={`${arrow} max-hero:hidden`}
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
        className={`block p-[clamp(8px,0.75vw,14px)] max-hero:-order-1 max-hero:w-23 max-hero:flex-none ${glass}`}
      >
        {/* A próxima imagem abre por cima da anterior. */}
        <span className="relative block h-full overflow-hidden rounded-[clamp(7px,0.6vw,12px)]">
          {products.map((item, index) => (
            <Image
              key={item.slug}
              src={item.portrait}
              alt=""
              fill
              sizes="(min-width: 821px) 34vw, 180px"
              className="z-0 object-cover [clip-path:inset(0_0_0_100%)] data-[state=current]:z-2 data-[state=current]:transition-[clip-path] data-[state=current]:duration-900 data-[state=current]:ease-out-expo data-[state=current]:[clip-path:inset(0)] data-[state=previous]:z-1 data-[state=previous]:[clip-path:inset(0)]"
              data-state={
                index === current ? "current" : index === previous ? "previous" : undefined
              }
            />
          ))}
        </span>
      </Link>
    </section>
  );
}
