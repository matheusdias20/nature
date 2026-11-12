"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";

const LINKS_NAV = [
  { href: "/#produtos", rotulo: "Produtos" },
  { href: "/#solucao", rotulo: "Sua consultora" },
  { href: "/#dicas", rotulo: "Dicas" },
  { href: "/#depoimentos", rotulo: "Depoimentos" },
];

function IconeSeta({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-200 ease-out ${className}`}
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export default function Nav() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="relative flex flex-wrap items-center justify-between gap-5">
      <Link
        href="/"
        aria-label="Naturê, início"
        className="inline-flex items-baseline"
      >
        <Logo variante="escuro" largura={150} className="w-30 md:w-37.5" />
      </Link>

      <nav
        aria-label="Principal"
        className="hidden flex-wrap gap-8 text-base md:flex"
      >
        {LINKS_NAV.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="relative text-foreground no-underline after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-salvia after:transition-[width] after:duration-200 after:ease-out hover:after:w-full"
          >
            {link.rotulo}
          </Link>
        ))}
      </nav>

      <div className="hidden items-center gap-5 md:flex">
        <Link
          href="/entrar"
          className="relative text-base font-medium text-foreground no-underline after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-salvia after:transition-[width] after:duration-200 after:ease-out hover:after:w-full"
        >
          Entrar
        </Link>
        <Link
          href="/#contato"
          className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-salvia px-6 font-medium text-creme no-underline transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-none"
        >
          Falar com a Rose
          <IconeSeta className="group-hover:translate-x-0.75" />
        </Link>
      </div>

      <button
        type="button"
        aria-expanded={menuAberto}
        aria-controls="menu-mobile"
        aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
        onClick={() => setMenuAberto((aberto) => !aberto)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-salvia text-salvia md:hidden"
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {menuAberto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {menuAberto && (
        <nav
          id="menu-mobile"
          aria-label="Principal"
          className="order-last flex w-full flex-col gap-4 rounded-3xl bg-creme p-5 text-base md:hidden"
        >
          {LINKS_NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuAberto(false)}
              className="text-foreground no-underline"
            >
              {link.rotulo}
            </Link>
          ))}
          <Link
            href="/entrar"
            onClick={() => setMenuAberto(false)}
            className="font-medium text-foreground no-underline"
          >
            Entrar
          </Link>
          <Link
            href="/#contato"
            onClick={() => setMenuAberto(false)}
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-salvia px-6 font-medium text-creme no-underline transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-none"
          >
            Falar com a Rose
            <IconeSeta className="group-hover:translate-x-0.75" />
          </Link>
        </nav>
      )}
    </header>
  );
}
