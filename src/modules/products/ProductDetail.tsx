"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { products } from "./catalog";
import styles from "./ProductDetail.module.css";

type Product = (typeof products)[number];

const demonstrations = {
  pomake: [
    {
      file: "pomake",
      width: 1200,
      height: 616,
      alt: "Post de confeitaria com arte à esquerda e legenda à direita.",
      caption:
        "Revise a arte e a legenda lado a lado. Depois, copie o texto e baixe a imagem para divulgar sua oferta.",
    },
  ],
  "ia-foto-estudio": [
    {
      file: "editor",
      width: 585,
      height: 585,
      alt: "Editor com mesa decorada e tema de Natal selecionados.",
      caption:
        "No editor, combine o ambiente com a ocasião da sua oferta. Aqui, a mesa decorada recebe um tema de Natal.",
    },
  ],
  "cardapio-inteligente": [
    {
      file: "cardapio-link",
      width: 700,
      height: 700,
      alt: "Ilustração do link de um cardápio sendo compartilhado.",
      caption: "Envie o link aos clientes para que consultem os itens e preços atualizados.",
    },
    {
      file: "cardapio-pdf",
      width: 700,
      height: 700,
      alt: "Ilustração de um cardápio exportado em PDF.",
      caption: "Baixe uma versão em PDF para imprimir ou enviar como arquivo.",
    },
  ],
  ctcheck: [
    {
      file: "ctcheck",
      width: 1200,
      height: 650,
      alt: "Diagrama do envio do canhoto pelo motorista até a conferência pela transportadora.",
      caption:
        "Na estrada, o motorista registra o comprovante. Na transportadora, a equipe confere o documento associado à entrega.",
    },
  ],
} satisfies Record<
  Product["slug"],
  { file: string; width: number; height: number; alt: string; caption: string }[]
>;

function CommercialLink({ product, placement }: { product: Product; placement: string }) {
  const destination = new URL(product.url);
  destination.searchParams.set("utm_source", "eduardo_pavani");
  destination.searchParams.set("utm_medium", "referral");
  destination.searchParams.set("utm_campaign", "vitrine_produtos");
  destination.searchParams.set("utm_content", product.slug);

  function trackClick() {
    const analytics = window as Window & { dataLayer?: Record<string, unknown>[] };
    (analytics.dataLayer ??= []).push({
      event: "product_cta_click",
      product_slug: product.slug,
      placement,
      destination_host: destination.hostname,
    });
  }

  return (
    <a href={destination.href} onClick={trackClick} className={styles.cta}>
      {product.cta}
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  return (
    <article className={styles.detail}>
      <header className={styles.hero}>
        <div>
          <p className={styles.audience}>{product.audience}</p>
          <h1>{product.name}</h1>
          <p className={styles.promise}>{product.promise}</p>
          <CommercialLink product={product} placement="detail_hero" />
        </div>
        <div className={styles.media} data-product={product.slug}>
          <Image
            src={product.image}
            alt={product.alt}
            width={1200}
            height={850}
            sizes="(min-width: 900px) 50vw, 100vw"
            loading="eager"
          />
        </div>
      </header>
      <section className={styles.workflow} aria-label="Como funciona">
        <div className={styles.introduction}>
          <h2>Como funciona</h2>
          <p>{product.description}</p>
        </div>
        <ol className={styles.steps}>
          {product.steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className={styles.proof}>
          {demonstrations[product.slug].map((demo) => (
            <figure key={demo.file}>
              <Image
                src={`/images/vitrine/detalhes/${demo.file}.webp`}
                alt={demo.alt}
                width={demo.width}
                height={demo.height}
                sizes="(min-width: 900px) 60vw, 100vw"
              />
              <figcaption>{demo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <CommercialLink product={product} placement="detail_footer" />
      </section>
    </article>
  );
}
