"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import Logo from "@/components/Logo";

function IconePainel() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="5" width="16" height="15" rx="3" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </svg>
  );
}

function IconeClientes() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5a3.5 3.5 0 0 1 0 7M18 14c2 .7 3 2.6 3 5" />
    </svg>
  );
}

function IconePedidos() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V7a3 3 0 0 1 6 0v1" />
    </svg>
  );
}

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

function IconeSair() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 5H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4M14 8l4 4-4 4M18 12H9" />
    </svg>
  );
}

const ITENS_MENU = [
  { href: "/painel", rotulo: "Painel da semana", Icone: IconePainel },
  { href: "/painel/clientes", rotulo: "Clientes", Icone: IconeClientes },
  { href: "/painel/pedidos/novo", rotulo: "Pedidos", Icone: IconePedidos },
];

const ITENS_MENU_RODAPE = [
  { href: "/painel", rotulo: "Painel", Icone: IconePainel },
  { href: "/painel/clientes", rotulo: "Clientes", Icone: IconeClientes },
  { href: "/painel/pedidos/novo", rotulo: "Pedido", Icone: IconePedidos },
];

export default function MenuPainel() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuAberto, setMenuAberto] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  async function sair() {
    await signOut(auth);
    router.push("/login");
  }

  useEffect(() => {
    if (!menuAberto) return;

    function aoClicarFora(evento: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(evento.target as Node)) {
        setMenuAberto(false);
      }
    }

    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === "Escape") setMenuAberto(false);
    }

    document.addEventListener("mousedown", aoClicarFora);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("mousedown", aoClicarFora);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [menuAberto]);

  function ativo(href: string) {
    return href === "/painel" ? pathname === "/painel" : pathname.startsWith(href);
  }

  return (
    <>
      {/* Topo mobile (abaixo de 768px) */}
      <header className="sticky top-0 z-30 -mx-3 -mt-3 flex min-h-16 items-center justify-between bg-creme px-4 md:hidden">
        <Link href="/" aria-label="Naturê, página pública" className="inline-flex shrink-0">
          <Logo variante="escuro" largura={104} />
        </Link>
        <div ref={menuRef} className="relative">
          <button
            type="button"
            aria-expanded={menuAberto}
            aria-label="Menu da Rose"
            onClick={() => setMenuAberto((valor) => !valor)}
            className="flex min-h-11 items-center gap-2 rounded-full border-1.5 border-borda-campo bg-transparent px-2.5 pr-2 font-medium text-foreground"
          >
            <span
              aria-hidden="true"
              className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full bg-ocre text-[15px] font-medium text-foreground"
            >
              R
            </span>
            Rose
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-texto-secundario)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {menuAberto && (
            <div
              role="menu"
              className="absolute right-0 top-full z-40 mt-2 flex w-55 flex-col gap-0.5 rounded-3xl border border-borda bg-white p-2 shadow-lg"
            >
              <div className="px-3 pt-2.5 pb-2 leading-tight">
                <div className="font-medium text-foreground">Rose</div>
                <div className="text-sm text-texto-secundario">Consultora</div>
              </div>
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                onClick={() => setMenuAberto(false)}
                className="flex min-h-12 items-center gap-2.5 rounded-2xl px-3 text-foreground no-underline"
              >
                <IconeSeta />
                Ver página pública
              </Link>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuAberto(false);
                  sair();
                }}
                style={{ color: "var(--color-argila-texto)" }}
                className="flex min-h-12 items-center gap-2.5 rounded-2xl bg-argila px-3 text-left"
              >
                <IconeSair />
                Sair
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Menu de baixo mobile (abaixo de 768px) */}
      <nav
        aria-label="Painel"
        className="fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-30 flex gap-0.5 rounded-full bg-salvia p-1.5 md:hidden"
      >
        {ITENS_MENU_RODAPE.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.rotulo}
            className={`flex min-h-13 flex-1 items-center justify-center rounded-full no-underline ${
              ativo(item.href) ? "bg-creme text-salvia" : "text-salvia-clara"
            }`}
          >
            <item.Icone />
          </Link>
        ))}
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Site"
          className="flex min-h-13 flex-1 items-center justify-center rounded-full text-salvia-clara no-underline"
        >
          <IconeSeta />
        </Link>
      </nav>

      <aside className="hidden flex-col gap-3 rounded-[28px] bg-salvia px-5 py-4 text-creme md:flex lg:sticky lg:top-5 lg:h-[calc(100vh-40px)] lg:w-62 lg:shrink-0 lg:flex-col lg:items-stretch lg:justify-between lg:gap-8 lg:overflow-visible lg:rounded-[36px] lg:px-5 lg:pt-8 lg:pb-6">
      <div className="flex flex-wrap items-center gap-4 lg:flex-col lg:items-stretch lg:gap-8">
        <Link
          href="/"
          aria-label="Naturê, página pública"
          className="inline-flex shrink-0 self-start px-3"
        >
          <Logo variante="claro" largura={132} className="w-33" />
        </Link>

        {/* Linha 1 no celular: avatar + Sair, ao lado da logo. Em telas
            grandes (lg+) isso vira o bloco de baixo, igual era antes. */}
        <div className="ml-auto flex shrink-0 items-center gap-3 lg:hidden">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ocre text-sm font-medium text-foreground"
          >
            R
          </span>
          <div className="leading-tight">
            <div className="text-sm font-medium whitespace-nowrap">Rose</div>
            <button
              type="button"
              onClick={sair}
              className="-mx-2 -my-1.5 px-2 py-1.5 text-xs text-salvia-clara"
            >
              Sair
            </button>
          </div>
        </div>

        {/* Linha 2 no celular: itens em pills com rolagem horizontal.
            Em lg+, continua a lista vertical de sempre. */}
        <nav
          aria-label="Painel"
          className="rolagem-escura flex w-full shrink-0 items-center gap-2 overflow-x-auto lg:w-auto lg:flex-col lg:items-stretch lg:gap-1.5 lg:overflow-visible"
        >
          {ITENS_MENU.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-11 shrink-0 items-center gap-3 rounded-full px-3.5 whitespace-nowrap no-underline lg:min-h-12.5 ${
                ativo(item.href) ? "bg-creme font-medium text-salvia" : "text-salvia-clara"
              }`}
            >
              <item.Icone />
              {item.rotulo}
            </Link>
          ))}

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white/10 px-3.5 whitespace-nowrap text-salvia-clara no-underline lg:min-h-12.5 lg:w-full lg:justify-between lg:gap-3 lg:rounded-none lg:border-t lg:border-l-0 lg:border-salvia-media lg:bg-transparent lg:px-3.5 lg:pt-3.5 lg:pl-3.5"
          >
            Ver página pública
            <IconeSeta />
          </Link>
        </nav>
      </div>

      <div className="hidden shrink-0 items-center gap-3 lg:mt-auto lg:flex lg:px-1.5">
        <span
          aria-hidden="true"
          className="flex h-10.5 w-10.5 shrink-0 items-center justify-center rounded-full bg-ocre font-medium text-foreground"
        >
          R
        </span>
        <div className="leading-tight">
          <div className="font-medium whitespace-nowrap">Rose</div>
          <button
            type="button"
            onClick={sair}
            className="text-sm text-salvia-clara"
          >
            Sair
          </button>
        </div>
      </div>
      </aside>
    </>
  );
}
