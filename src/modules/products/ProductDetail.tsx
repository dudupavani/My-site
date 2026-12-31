import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "./catalog";
import styles from "./ProductDetail.module.css";

function ProductLink({ link }: { link: Product["link"] }) {
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
      {link.label}
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  return (
    <main className={styles.detail}>
      <article>
        <header className={styles.hero}>
          <div>
            <h1>{product.name}</h1>
            <p className={styles.promise}>{product.promise}</p>
          </div>
          <div className={styles.facts}>
            <dl>
              <div>
                <dt>Para quem</dt>
                <dd>{product.audience}</dd>
              </div>
              <div>
                <dt>Situação</dt>
                <dd>{product.status}</dd>
              </div>
            </dl>
            <ProductLink link={product.link} />
          </div>
        </header>

        <div className={styles.cover}>
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(min-width: 1328px) 1280px, 100vw"
            loading="eager"
          />
        </div>

        <section className={styles.about}>
          <h2>{product.headline ?? "O produto"}</h2>
          <div>
            <p className={styles.lead}>{product.description}</p>
            <p>{product.value}</p>
          </div>
        </section>

        {product.gains && (
          <section className={styles.gains}>
            <h2>{product.gains.title}</h2>
            <ul>
              {product.gains.items.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={styles.how}>
          <h2>Como funciona</h2>
          <ol>
            {product.steps.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className={styles.gallery}>
          {product.gallery.map((item) => (
            <figure key={item.src} data-half={item.half}>
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 1328px) 1280px, 100vw"
              />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>

        <footer className={styles.end}>
          <p>Produto criado por Eduardo Pavani</p>
          <ProductLink link={product.link} />
        </footer>
      </article>
    </main>
  );
}
