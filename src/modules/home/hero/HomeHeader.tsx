"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { InstagramIcon, LinkedInIcon } from "@/src/shared/ui/icons/SocialIcons";
import { contactLinks } from "./links";
import styles from "./Hero.module.css";

const mainLinks = [
  { href: "/#produtos", label: "Produtos" },
  { href: "/trajetoria", label: "Trajetória" },
  { href: "/cases", label: "Cases" },
  { href: "/formacao", label: "Formação" },
];

export function HomeHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();

  return (
    <header className={styles.header}>
      <Link href="/" aria-label="Eduardo Pavani, início" className={styles.symbol}>
        <img src="/images/symbol-white.svg" alt="" width={162} height={162} />
      </Link>

      <nav aria-label="Navegação principal" className={styles.nav}>
        {mainLinks.map(({ href, label }) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
        <Link href="/blog" className={styles.navEnd}>
          Conteúdo
        </Link>
        <a
          href={contactLinks.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.pill}
        >
          Contato
        </a>
      </nav>

      <button
        type="button"
        aria-label="Abrir menu"
        aria-haspopup="dialog"
        className={styles.burger}
        onClick={() => menu.current?.showModal()}
      >
        <Menu aria-hidden="true" strokeWidth={1.6} />
      </button>

      <dialog ref={menu} aria-label="Menu" className={styles.sheet}>
        <button
          type="button"
          aria-label="Fechar menu"
          className={styles.sheetClose}
          onClick={closeMenu}
        >
          <X aria-hidden="true" strokeWidth={1.6} />
        </button>
        <nav aria-label="Navegação principal">
          {[...mainLinks, { href: "/blog", label: "Conteúdo" }].map(({ href, label }) => (
            <Link key={href} href={href} onClick={closeMenu}>
              {label}
            </Link>
          ))}
          <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">
            Contato
          </a>
        </nav>
        <div className={styles.sheetSocial}>
          <a
            href={contactLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            href={contactLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
        </div>
      </dialog>
    </header>
  );
}
