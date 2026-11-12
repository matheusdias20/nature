"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";

const LINKS_NAV = [
  { href: "#produtos", rotulo: "Produtos" },
  { href: "#solucao", rotulo: "Sua consultora" },
  { href: "#dicas", rotulo: "Dicas" },
  { href: "#depoimentos", rotulo: "Depoimentos" },
];

function IconeSeta() {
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
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export default function Nav() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="relative flex flex-wrap items-center justify-between gap-5">
      <a
        href="#"
        aria-label="Naturê, início"
        className="inline-flex items-baseline"
      >
        <Logo variante="escuro" largura={150} className="w-[120px] md:w-[150px]" />
      </a>

      <nav
        aria-label="Principal"
        className="hidden flex-wrap gap-8 text-base md:flex"
      >
        {LINKS_NAV.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-[#1F2A24] no-underline"
          >
            {link.rotulo}
          </a>
        ))}
      </nav>

      <div className="hidden items-center gap-5 md:flex">
        <Link href="/entrar" className="text-base font-medium text-[#1F2A24] no-underline">
          Entrar
        </Link>
        <a
          href="#contato"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-salvia px-6 font-medium text-creme no-underline"
        >
          Falar com a Rose
          <IconeSeta />
        </a>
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
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuAberto(false)}
              className="text-[#1F2A24] no-underline"
            >
              {link.rotulo}
            </a>
          ))}
          <Link
            href="/entrar"
            onClick={() => setMenuAberto(false)}
            className="font-medium text-[#1F2A24] no-underline"
          >
            Entrar
          </Link>
          <a
            href="#contato"
            onClick={() => setMenuAberto(false)}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-salvia px-6 font-medium text-creme no-underline"
          >
            Falar com a Rose
            <IconeSeta />
          </a>
        </nav>
      )}
    </header>
  );
}
