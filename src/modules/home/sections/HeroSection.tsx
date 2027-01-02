import { Fragment, type CSSProperties } from "react";
import { HeroLight } from "@/src/modules/home/hero/HeroLight";
import { HeroProducts } from "@/src/modules/home/hero/HeroProducts";
import { HomeHeader } from "@/src/modules/home/hero/HomeHeader";
import { contactLinks } from "@/src/modules/home/hero/links";
import { InstagramIcon, LinkedInIcon } from "@/src/shared/ui/icons/SocialIcons";

const portrait = "/images/me-hero.webp";
const wordmark = "eduardopavani";

const lines = [
  "left-[14%] animate-[line-in_1.6s_var(--ease-out-expo)_both] max-hero:hidden",
  "left-[39%] animate-[line-in_1.6s_100ms_var(--ease-out-expo)_both] max-hero:left-1/3",
  "left-[64%] animate-[line-in_1.6s_200ms_var(--ease-out-expo)_both] max-hero:left-2/3",
  "left-[89%] animate-[line-in_1.6s_300ms_var(--ease-out-expo)_both] max-hero:hidden",
];

const socialLink =
  "p-[11px] opacity-85 transition-[opacity,color] duration-250 hover:text-gold-200 hover:opacity-100";

export function HeroSection() {
  return (
    // z-21: acima do .progressive-blur fixo da home, que cobriria o rodapé da hero.
    <div className="relative z-21 flex min-h-svh flex-col bg-gold-100 p-3 2xl:p-5">
      {/* No desktop o destaque se posiciona sobre a hero; no celular fica logo abaixo. */}
      <div className="relative flex flex-1 flex-col text-cream **:focus-visible:outline-2 **:focus-visible:outline-offset-3 **:focus-visible:outline-gold-300 motion-reduce:**:animate-none! motion-reduce:**:transition-none!">
        <div className="relative isolate min-h-160 flex-1 max-hero:min-h-[max(40rem,calc(100svh-1.5rem))] max-hero:flex-none overflow-hidden rounded-[clamp(18px,1.5vw,28px)] bg-ink bg-[radial-gradient(90%_80%_at_80%_20%,#6a5236,transparent_70%),radial-gradient(60%_70%_at_0_30%,#7c6443,transparent_70%)] text-cream">
          <HeroLight portrait={portrait} />
          {/* O deslocamento de -51.5% precisa bater com PORTRAIT_SHIFT em HeroLight.tsx. */}
          <div
            data-hero-portrait
            className="absolute top-[3%] left-[43%] -z-4 aspect-[1024/1111] h-[113%] -translate-x-[51.5%] animate-[portrait-in_1.8s_var(--ease-out-expo)_both] max-hero:top-18 max-hero:left-1/2 max-hero:h-auto max-hero:w-[max(128vw,62svh)] max-hero:mask-b-from-75%"
            style={{ "--portrait": `url(${portrait})` } as CSSProperties}
          >
            <img
              src={portrait}
              alt="Eduardo Pavani"
              width={1024}
              height={1111}
              fetchPriority="high"
              className="h-full w-full max-w-none filter-[saturate(0.86)_contrast(1.08)_brightness(0.93)] mask-[linear-gradient(to_right,#000_64%,rgb(0_0_0/0.5)_80%,transparent_95%)]"
            />
            {/* Luz dourada recortada na silhueta */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(100deg,rgb(238_205_150/0.75)_22%,rgb(157_120_70/0.25)_48%,rgb(20_12_5/0.75)_74%)] mask-(image:--portrait) mask-size-[100%_100%] mask-center mask-no-repeat mix-blend-soft-light"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-3 bg-[radial-gradient(85%_58%_at_28%_106%,rgb(15_12_9/0.95),rgb(15_12_9/0.6)_50%,transparent),linear-gradient(to_bottom,rgb(15_12_9/0.5),transparent_20%)] max-hero:bg-[linear-gradient(to_top,rgb(15_12_9/0.96)_12%,rgb(15_12_9/0.62)_40%,transparent_60%),linear-gradient(to_bottom,rgb(15_12_9/0.5),transparent_18%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-2 bg-[url(/images/grain.svg)] opacity-34 mix-blend-overlay"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1">
            {lines.map((line) => (
              <span
                key={line}
                className={`absolute inset-y-0 w-px origin-top bg-cream/13 ${line}`}
              />
            ))}
          </div>

          <HomeHeader />

          <div className="absolute inset-x-5 md:inset-x-8 xl:inset-x-14 2xl:inset-x-18 bottom-[clamp(32px,4.6vh,60px)] max-hero:bottom-8">
            <div className="@container w-[min(100%,178vh)]">
              {/* Alinhado à esquerda, com folga à direita: o nome não ocupa a largura toda. */}
              <p
                aria-label={wordmark}
                className="-ml-[0.02em] hero:mb-4 text-[13.85cqw] leading-none max-hero:text-[25cqw] max-hero:leading-[0.9] font-bold tracking-[-0.06em] whitespace-nowrap [clip-path:inset(-10%_-1%_-12%)]"
              >
                {[...wordmark].map((letter, index) => (
                  <Fragment key={index}>
                    {/* No celular, o sobrenome vai para a linha de baixo. */}
                    {index === "eduardo".length && <br className="hero:hidden" />}
                    <span
                      aria-hidden="true"
                      className="inline-block animate-[letter-in_1.25s_calc(250ms+var(--i)*38ms)_var(--ease-out-expo)_both]"
                      style={{ "--i": index } as CSSProperties}
                    >
                      {letter}
                    </span>
                  </Fragment>
                ))}
              </p>
              <h1 className="mt-[clamp(8px,1.4vh,20px)] max-w-[16em] hero:mb-6 hero:max-w-[54cqw] animate-[rise-in_1.1s_800ms_var(--ease-out-expo)_both] text-[clamp(14px,1.48vw,28px)] leading-[1.6] opacity-70 md:opacity-100 md:leading-normal text-pretty max-hero:mt-4 max-hero:text-[16.5px]">
                Concepção e estratégia de produtos digitais, integrando visão de negócio, design e
                tecnologia com experiência de quem já empreendeu.
              </h1>
            </div>
          </div>

          <div className="absolute right-2.5 md:right-5.5 xl:right-11.5 2xl:right-15.5 bottom-[clamp(36px,5vh,64px)] flex animate-[rise-in_1s_1.2s_var(--ease-out-expo)_both] max-hero:hidden">
            <a
              href={contactLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visite meu perfil no LinkedIn"
              className={socialLink}
            >
              <LinkedInIcon className="size-5" />
            </a>
            <a
              href={contactLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visite meu perfil no Instagram"
              className={socialLink}
            >
              <InstagramIcon className="size-5" />
            </a>
          </div>
        </div>
        <HeroProducts />
      </div>
    </div>
  );
}
