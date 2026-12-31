"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/src/modules/products/catalog";
import styles from "./Hero.module.css";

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
    <section aria-label="Meus produtos" className={styles.products}>
      <div className={`${styles.glass} ${styles.productText}`}>
        <p className={styles.productLabel}>Meus produtos</p>
        <div aria-live="polite">
          <div key={product.slug} className={previous === null ? undefined : styles.swap}>
            <p className={styles.productName}>{product.name}</p>
            <p className={styles.productPromise}>{product.promise}</p>
          </div>
        </div>
        <Link
          {...linkProps}
          aria-label={`Ver projeto ${product.name}`}
          className={styles.productCover}
        />
        <div className={styles.productControls}>
          <Link
            {...linkProps}
            aria-label={`Ver projeto ${product.name}`}
            className={styles.productLink}
          >
            Ver projeto
          </Link>
          <div>
            <button
              type="button"
              aria-label="Produto anterior"
              className={styles.previous}
              onClick={() => move(-1)}
            >
              <ArrowLeft aria-hidden="true" strokeWidth={1.6} />
            </button>
            <button type="button" aria-label="Próximo produto" onClick={() => move(1)}>
              <ArrowRight aria-hidden="true" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

      <Link
        {...linkProps}
        tabIndex={-1}
        aria-hidden="true"
        className={`${styles.glass} ${styles.productImage}`}
      >
        <span>
          {products.map((item, index) => (
            <Image
              key={item.slug}
              src={item.portrait}
              alt=""
              fill
              sizes="(min-width: 821px) 34vw, 180px"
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
