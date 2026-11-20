"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import Button from "@/components/Button";
import IconeSeta from "@/components/IconeSeta";

const LINKS_NAV = [
  { href: "/#produtos", rotulo: "Produtos" },
  { href: "/#solucao", rotulo: "Sua consultora" },
  { href: "/#dicas", rotulo: "Dicas" },
  { href: "/#depoimentos", rotulo: "Depoimentos" },
];

function IconeSetaMenu() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--color-texto-secundario)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export default function Nav() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);

  useEffect(() => {
    if (!menuMobileAberto) return;

    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === "Escape") setMenuMobileAberto(false);
    }

    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [menuMobileAberto]);

  useEffect(() => {
    if (!menuMobileAberto) return;

    const overflowOriginal = document.body.style.overflow;
    const overscrollOriginal = document.body.style.overscrollBehavior;
    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "contain";

    return () => {
      document.body.style.overflow = overflowOriginal;
      document.body.style.overscrollBehavior = overscrollOriginal;
    };
  }, [menuMobileAberto]);

  return (
    <>
    <header className="relative hidden flex-wrap items-center justify-between gap-5 md:flex">
      <Link
        href="/"
        aria-label="Naturê, início"
        className="inline-flex items-center"
      >
        <Logo variante="escuro" largura={140} className="w-28 lg:w-35" />
      </Link>

      <nav
        aria-label="Principal"
        className="hidden flex-wrap gap-8 text-base lg:flex"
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

      <div className="hidden items-center gap-5 lg:flex">
        <Button
          href="/#contato"
          className="group min-h-12 gap-2 rounded-full px-6 font-medium"
        >
          Falar com a Rose
          <IconeSeta />
        </Button>
      </div>

      <Button
        variante="contorno"
        onClick={() => setMenuAberto((aberto) => !aberto)}
        aria-expanded={menuAberto}
        aria-controls="menu-mobile"
        aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
        className="h-11 w-11 rounded-full lg:hidden"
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
      </Button>

      {menuAberto && (
        <nav
          id="menu-mobile"
          aria-label="Principal"
          className="order-last flex w-full flex-col gap-4 rounded-3xl bg-creme p-5 text-base lg:hidden"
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
          <Button
            href="/#contato"
            onClick={() => setMenuAberto(false)}
            className="group min-h-12 justify-center gap-2 rounded-full px-6 font-medium"
          >
            Falar com a Rose
            <IconeSeta />
          </Button>
        </nav>
      )}
    </header>

    <header className="relative flex items-center justify-between gap-3 md:hidden">
      <Link
        href="/"
        aria-label="Naturê, início"
        className="inline-flex items-center"
      >
        <Logo variante="escuro" largura={112} className="w-28" />
      </Link>

      <button
        type="button"
        onClick={() => setMenuMobileAberto((aberto) => !aberto)}
        aria-expanded={menuMobileAberto}
        aria-controls="menu-mobile-tela-cheia"
        aria-label={menuMobileAberto ? "Fechar menu" : "Abrir menu"}
        className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-salvia text-creme"
      >
        <svg
          aria-hidden="true"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {menuMobileAberto ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 8h16M4 16h16" />
          )}
        </svg>
      </button>

      {menuMobileAberto && (
        <div
          id="menu-mobile-tela-cheia"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-3 z-50 flex h-[calc(100dvh-24px)] flex-col overflow-y-auto overscroll-contain rounded-4xl bg-salvia-clara p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              aria-label="Naturê, início"
              onClick={() => setMenuMobileAberto(false)}
              className="inline-flex items-center"
            >
              <Logo variante="escuro" largura={150} className="w-37.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuMobileAberto(false)}
              aria-label="Fechar menu"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-salvia bg-transparent text-salvia"
            >
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav aria-label="Principal" className="mt-4 flex flex-col">
            {LINKS_NAV.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuMobileAberto(false)}
                className="flex min-h-15.5 items-center justify-between border-b border-borda font-titulo text-2xl text-salvia no-underline"
              >
                {link.rotulo}
                <IconeSetaMenu />
              </Link>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-2.5">
            <Button
              href="/#contato"
              onClick={() => setMenuMobileAberto(false)}
              className="min-h-13 w-full justify-center gap-2 rounded-full font-medium"
            >
              Falar com a Rose
              <IconeSeta />
            </Button>
            <Button
              variante="contorno"
              href="/login"
              onClick={() => setMenuMobileAberto(false)}
              className="min-h-13 w-full justify-center rounded-full font-medium"
            >
              Área da consultora
            </Button>
          </div>
        </div>
      )}
    </header>
    </>
  );
}
