import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "./catalog";

const sectionTitle =
  "text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.2] font-light tracking-[-0.03em] text-balance text-gold-400";

function ProductLink({ link }: { link: Product["link"] }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 font-medium whitespace-nowrap text-gold-950 transition-colors duration-200 hover:bg-gold-500 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold-400 max-md:w-full"
    >
      {link.label}
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  return (
    <main className="min-h-full bg-zinc-900 px-[clamp(1.25rem,4vw,3rem)] pt-[clamp(2rem,5vw,4.5rem)] pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-zinc-100">
      <article className="mx-auto max-w-7xl">
        <header className="mb-[clamp(2rem,4vw,3.5rem)] grid gap-8 md:grid-cols-[minmax(0,1fr)_21rem] md:gap-12">
          <div>
            <h1 className="text-[clamp(2.75rem,7vw,6rem)] leading-none font-light tracking-[-0.045em] text-balance">
              {product.name}
            </h1>
            <p className="mt-5 max-w-[34ch] text-[clamp(1.15rem,2vw,1.6rem)] leading-[1.4] text-pretty text-zinc-400">
              {product.promise}
            </p>
          </div>
          <div className="grid content-end gap-7">
            <dl className="grid gap-4">
              <div>
                <dt className="text-sm/normal text-gold-500">Para quem</dt>
                <dd className="mt-0.5">{product.audience}</dd>
              </div>
            </dl>
            <ProductLink link={product.link} />
          </div>
        </header>

        {/* Sem corte: a altura acompanha a proporção do próprio arquivo. */}
        <div className="overflow-hidden rounded-[clamp(14px,1.8vw,24px)] bg-gold-950">
          <Image
            src={product.image}
            alt={product.alt}
            width={2000}
            height={1250}
            className="h-auto w-full"
            sizes="(min-width: 1328px) 1280px, 100vw"
            loading="eager"
          />
        </div>

        <section className="grid gap-6 py-[clamp(3rem,7vw,3.3rem)] mb-20 md:grid-cols-[7fr_5fr] md:gap-x-24 border-b border-border">
          <div className="space-y-6">
            <h2 className="text-[clamp(1.6rem,5vw,3.3rem)] font-semibold">
              {product.headline ?? "O produto"}
            </h2>
            <p className="text-[clamp(1.15rem,1.7vw,.4rem)] leading-[1.6] text-pretty text-zinc-400">
              {product.description}
            </p>
          </div>
          <div className="border-l-3 border-gold-600 pl-8">
            <p className="max-w-[60ch] text-[1.05rem] leading-[1.7] text-pretty text-white lg:text-zinc-400">
              {product.value}
            </p>
          </div>
        </section>

        {product.gains && (
          <section className="grid gap-6 pb-[clamp(3rem,7vw,6rem)] md:grid-cols-[1fr_2fr] md:gap-x-12">
            <h2 className={sectionTitle}>{product.gains.title}</h2>
            <ul>
              {product.gains.items.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-x-8 gap-y-1.5 border-t border-zinc-800 py-5.5 last:pb-0 md:grid-cols-[2fr_3fr] md:first:border-t-0 md:first:pt-0"
                >
                  <h3 className="text-lg font-medium text-balance">{item.title}</h3>
                  <p className="max-w-[48ch] leading-[1.6] text-pretty text-zinc-400">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="pb-[clamp(3rem,7vw,6rem)]">
          <h2 className={sectionTitle}>Como funciona</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-6">
            {product.steps.map((step, index) => (
              <li key={step.title} className="border-t border-gold-800 pt-5">
                <span aria-hidden="true" className="font-mono text-[0.9rem] text-gold-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2.5 mb-1.5 text-xl/normal font-medium text-balance">
                  {step.title}
                </h3>
                <p className="max-w-[42ch] leading-[1.6] text-pretty text-zinc-400">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid gap-x-6 gap-y-[clamp(2rem,4vw,3rem)] md:grid-cols-2">
          {product.gallery.map((item) => (
            <figure key={item.src} className={item.half ? undefined : "md:col-span-full"}>
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                className="h-auto w-full rounded-[clamp(14px,1.8vw,24px)]"
                sizes="(min-width: 1328px) 1280px, 100vw"
              />
              <figcaption className="mt-3.5 text-[0.95rem] text-zinc-400">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <footer className="mt-[clamp(3rem,6vw,5rem)] flex flex-wrap items-center justify-end gap-5 border-t border-gold-800 pt-7 text-zinc-400">
          <ProductLink link={product.link} />
        </footer>
      </article>
    </main>
  );
}
