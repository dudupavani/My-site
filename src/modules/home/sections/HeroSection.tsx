import type { CSSProperties } from "react";
import { HeroLight } from "@/src/modules/home/hero/HeroLight";
import { HeroProducts } from "@/src/modules/home/hero/HeroProducts";
import { HomeHeader } from "@/src/modules/home/hero/HomeHeader";
import { contactLinks } from "@/src/modules/home/hero/links";
import { wordmarkLetters, wordmarkViewBox } from "@/src/modules/home/hero/wordmark";
import { InstagramIcon, LinkedInIcon } from "@/src/shared/ui/icons/SocialIcons";
import styles from "@/src/modules/home/hero/Hero.module.css";

const portrait = "/images/me-hero.webp";

export function HeroSection() {
  return (
    <div className={styles.frame}>
      <div className={styles.hero}>
        <HeroLight portrait={portrait} className={styles.light} />
        <div
          data-hero-portrait
          className={styles.portrait}
          style={{ "--portrait": `url(${portrait})` } as CSSProperties}
        >
          <img src={portrait} alt="Eduardo Pavani" width={1024} height={1111} fetchPriority="high" />
          <span aria-hidden="true" />
        </div>
        <div aria-hidden="true" className={styles.shade} />
        <div aria-hidden="true" className={styles.grain} />
        <div aria-hidden="true" className={styles.lines}>
          <span />
          <span />
          <span />
          <span />
        </div>

        <HomeHeader />

        <div className={styles.intro}>
          <svg
            viewBox={wordmarkViewBox}
            role="img"
            aria-label="eduardopavani"
            className={styles.wordmark}
          >
            {wordmarkLetters.map((letter, index) => (
              <path
                key={index}
                d={letter}
                fillRule="evenodd"
                style={{ "--i": index } as CSSProperties}
              />
            ))}
          </svg>
          <h1>
            Concepção e estratégia de produtos digitais, integrando visão de negócio, design e
            tecnologia com experiência de quem já empreendeu.
          </h1>
        </div>

        <HeroProducts />

        <div className={styles.social}>
          <a
            href={contactLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visite meu perfil no LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            href={contactLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visite meu perfil no Instagram"
          >
            <InstagramIcon />
          </a>
        </div>
      </div>
    </div>
  );
}
