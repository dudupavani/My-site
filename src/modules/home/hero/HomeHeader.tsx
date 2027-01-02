"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { InstagramIcon, LinkedInIcon } from "@/src/shared/ui/icons/SocialIcons";
import { contactLinks } from "./links";

const mainLinks = [
  { href: "/#produtos", label: "Produtos" },
  { href: "/trajetoria", label: "Trajetória" },
  { href: "/cases", label: "Cases" },
  { href: "/formacao", label: "Formação" },
];

const navLink =
  "py-2 opacity-86 transition-[opacity,color] duration-250 hover:text-gold-200 hover:opacity-100";
const sheetSocialLink = "p-[11px] opacity-85";

export function HomeHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();

  return (
    <header className="absolute inset-x-0 top-0 z-1 flex animate-[rise-in_1s_500ms_var(--ease-out-expo)_both] items-center gap-[clamp(24px,2.9vw,56px)] px-5 md:px-8 xl:px-14 2xl:px-18 py-[clamp(18px,2.2vw,40px)] text-[clamp(15px,1.06vw,20px)]">
      <Link href="/" aria-label="Eduardo Pavani, início">
        <img
          src="/images/symbol-white.svg"
          alt=""
          width={162}
          height={162}
          className="h-[clamp(30px,2.4vw,44px)] w-auto"
        />
      </Link>

      <nav
        aria-label="Navegação principal"
        className="flex flex-1 items-center gap-[clamp(20px,2.3vw,44px)] max-hero:hidden"
      >
        {mainLinks.map(({ href, label }) => (
          <Link key={href} href={href} className={navLink}>
            {label}
          </Link>
        ))}
        <Link href="/blog" className={`ml-auto ${navLink}`}>
          Conteúdo
        </Link>
        <a
          href={contactLinks.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-cream px-[1.6em] py-[0.6em] font-medium text-gold-950 transition-colors duration-250 hover:bg-gold-300"
        >
          Contato
        </a>
      </nav>

      <button
        type="button"
        aria-label="Abrir menu"
        aria-haspopup="dialog"
        className="-mr-2.5 ml-auto grid size-11 place-items-center hero:hidden"
        onClick={() => menu.current?.showModal()}
      >
        <Menu aria-hidden="true" strokeWidth={1.6} />
      </button>

      {/* O id também trava a rolagem da página, no body de app/layout.tsx. */}
      <dialog
        ref={menu}
        id="home-menu"
        aria-label="Menu"
        className="fixed inset-0 size-full max-h-none max-w-none flex-col justify-end gap-6 bg-[rgb(27_20_12/0.97)] p-7 text-cream open:flex open:animate-[rise-in_500ms_var(--ease-out-expo)_both] hero:hidden"
      >
        <button
          type="button"
          aria-label="Fechar menu"
          className="absolute top-6.5 right-4 grid size-11 place-items-center"
          onClick={closeMenu}
        >
          <X aria-hidden="true" strokeWidth={1.6} />
        </button>
        <nav
          aria-label="Navegação principal"
          className="flex flex-col items-start gap-1.5 text-[34px] leading-[1.45] tracking-[-0.02em]"
        >
          {[...mainLinks, { href: "/blog", label: "Conteúdo" }].map(({ href, label }) => (
            <Link key={href} href={href} onClick={closeMenu}>
              {label}
            </Link>
          ))}
          <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">
            Contato
          </a>
        </nav>
        <div className="-ml-[11px] flex">
          <a
            href={contactLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={sheetSocialLink}
          >
            <LinkedInIcon className="size-5" />
          </a>
          <a
            href={contactLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className={sheetSocialLink}
          >
            <InstagramIcon className="size-5" />
          </a>
        </div>
      </dialog>
    </header>
  );
}
