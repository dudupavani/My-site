import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "./catalog";
import styles from "./ProductDetail.module.css";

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

export function ProductDetail({ product }: { product: Product }) {
  const proof = demonstrations[product.slug];
  return (
    <main className={styles.detail}>
      <article>
        <header className={styles.hero}>
          <p className={styles.audience}>{product.audience}</p>
          <h1>{product.name}</h1>
          <p className={styles.promise}>{product.promise}</p>
        </header>
        <div className={styles.cover} data-product={product.slug}>
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(min-width: 1200px) 1120px, 100vw"
            loading="eager"
          />
        </div>
        <section className={styles.section}>
          <h2>O produto</h2>
          <div>
            <p>{product.description}</p>
            <h3>Onde gera valor</h3>
            <p>{product.value}</p>
          </div>
        </section>
        <section className={styles.section}>
          <h2>Como funciona</h2>
          <ol className={styles.steps}>
            {product.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
        <div className={styles.proof} data-pair={proof.length > 1}>
          {proof.map((demo) => (
            <figure key={demo.file}>
              <Image
                src={`/images/vitrine/detalhes/${demo.file}.webp`}
                alt={demo.alt}
                width={demo.width}
                height={demo.height}
                sizes={
                  proof.length > 1
                    ? "(min-width: 768px) 44vw, 100vw"
                    : "(min-width: 768px) 760px, 100vw"
                }
              />
              <figcaption>{demo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <footer className={styles.credit}>
          <span>Produto criado por Eduardo Pavani</span>
          <a href={product.url}>
            {product.slug === "ctcheck" ? "Contato sobre o projeto" : "Site do produto"}{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </footer>
      </article>
    </main>
  );
}
