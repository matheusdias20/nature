"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

export type OpcaoSeletorBusca = {
  valor: string;
  rotulo: string;
  detalhe?: string;
};

type SeletorBuscaProps = {
  opcoes: OpcaoSeletorBusca[];
  valor: string;
  onChange: (valor: string) => void;
  placeholder?: string;
  "aria-label": string;
  id?: string;
};

function normalizarTexto(valor: string): string {
  return valor
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

function IconeChevron() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function IconeCheck() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}

export default function SeletorBusca({
  opcoes,
  valor,
  onChange,
  placeholder = "Selecione",
  "aria-label": ariaLabel,
  id,
}: SeletorBuscaProps) {
  const [aberto, setAberto] = useState(false);
  const [busca, setBusca] = useState("");
  const [destaque, setDestaque] = useState(0);

  const raizRef = useRef<HTMLDivElement>(null);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const buscaRef = useRef<HTMLInputElement>(null);

  const opcaoSelecionada = opcoes.find((opcao) => opcao.valor === valor) ?? null;

  const opcoesFiltradas = useMemo(() => {
    const buscaNormalizada = normalizarTexto(busca.trim());
    if (!buscaNormalizada) return opcoes;
    return opcoes.filter((opcao) =>
      normalizarTexto(`${opcao.rotulo} ${opcao.detalhe ?? ""}`).includes(
        buscaNormalizada,
      ),
    );
  }, [opcoes, busca]);

  useEffect(() => {
    if (!aberto) return;

    function aoClicarFora(evento: MouseEvent) {
      if (raizRef.current && !raizRef.current.contains(evento.target as Node)) {
        setAberto(false);
      }
    }

    document.addEventListener("mousedown", aoClicarFora);
    return () => document.removeEventListener("mousedown", aoClicarFora);
  }, [aberto]);

  const [abertoAnterior, setAbertoAnterior] = useState(aberto);
  if (aberto !== abertoAnterior) {
    setAbertoAnterior(aberto);
    if (aberto) {
      setBusca("");
      const indiceAtual = opcoes.findIndex((opcao) => opcao.valor === valor);
      setDestaque(indiceAtual >= 0 ? indiceAtual : 0);
    }
  }

  useEffect(() => {
    if (!aberto) return;
    const temporizador = setTimeout(() => buscaRef.current?.focus(), 0);
    return () => clearTimeout(temporizador);
  }, [aberto]);

  const [buscaAnterior, setBuscaAnterior] = useState(busca);
  if (busca !== buscaAnterior) {
    setBuscaAnterior(busca);
    setDestaque(0);
  }

  function abrir() {
    setAberto(true);
  }

  function fechar() {
    setAberto(false);
    botaoRef.current?.focus();
  }

  function escolher(opcaoValor: string) {
    onChange(opcaoValor);
    setAberto(false);
    botaoRef.current?.focus();
  }

  function aoTeclarBotao(evento: ReactKeyboardEvent<HTMLButtonElement>) {
    if (evento.key === "ArrowDown" || evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      abrir();
    }
  }

  function aoTeclarLista(evento: ReactKeyboardEvent<HTMLInputElement>) {
    if (evento.key === "ArrowDown") {
      evento.preventDefault();
      setDestaque((indice) => Math.min(indice + 1, opcoesFiltradas.length - 1));
    } else if (evento.key === "ArrowUp") {
      evento.preventDefault();
      setDestaque((indice) => Math.max(indice - 1, 0));
    } else if (evento.key === "Enter") {
      evento.preventDefault();
      const opcao = opcoesFiltradas[destaque];
      if (opcao) escolher(opcao.valor);
    } else if (evento.key === "Escape") {
      evento.preventDefault();
      fechar();
    }
  }

  const idLista = id ? `${id}-lista` : undefined;
  const idDestaque =
    idLista && opcoesFiltradas[destaque]
      ? `${idLista}-opcao-${destaque}`
      : undefined;

  return (
    <div ref={raizRef} className="relative">
      <button
        ref={botaoRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={aberto}
        aria-controls={idLista}
        aria-label={ariaLabel}
        onClick={() => (aberto ? fechar() : abrir())}
        onKeyDown={aoTeclarBotao}
        className="flex h-13.5 w-full items-center justify-between rounded-2xl border-[1.5px] border-borda-campo bg-creme px-4 text-base text-foreground"
      >
        <span className={opcaoSelecionada ? "" : "text-texto-secundario"}>
          {opcaoSelecionada ? opcaoSelecionada.rotulo : placeholder}
        </span>
        <span className="text-salvia">
          <IconeChevron />
        </span>
      </button>

      {aberto && (
        <div className="absolute top-[calc(100%+6px)] left-0 z-20 flex w-full flex-col gap-2 rounded-[20px] border border-borda bg-white p-2 shadow-[0_12px_28px_-12px_rgba(31,42,36,0.25)]">
          <input
            ref={buscaRef}
            type="text"
            value={busca}
            onChange={(evento) => setBusca(evento.target.value)}
            onKeyDown={aoTeclarLista}
            placeholder="Buscar cliente"
            aria-label="Buscar cliente"
            role="searchbox"
            aria-controls={idLista}
            aria-activedescendant={idDestaque}
            className="h-11 rounded-full border-[1.5px] border-borda bg-creme px-4 text-[15px] text-foreground"
          />

          <ul
            id={idLista}
            role="listbox"
            aria-label={ariaLabel}
            className="m-0 flex max-h-70 flex-col gap-0.5 overflow-y-auto p-0"
          >
            {opcoesFiltradas.length === 0 ? (
              <li className="px-3 py-3 text-sm text-texto-secundario">
                Nenhuma cliente encontrada
              </li>
            ) : (
              opcoesFiltradas.map((opcao, indice) => {
                const selecionada = opcao.valor === valor;
                const destacada = indice === destaque;
                return (
                  <li
                    key={opcao.valor}
                    id={idLista ? `${idLista}-opcao-${indice}` : undefined}
                    role="option"
                    aria-selected={selecionada}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setDestaque(indice)}
                      onClick={() => escolher(opcao.valor)}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left ${
                        selecionada
                          ? "bg-salvia-clara"
                          : destacada
                            ? "bg-salvia-clara-2"
                            : "bg-transparent"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[15px] text-foreground">
                          {opcao.rotulo}
                        </span>
                        {opcao.detalhe && (
                          <span className="block truncate text-sm text-texto-secundario">
                            {opcao.detalhe}
                          </span>
                        )}
                      </span>
                      {selecionada && (
                        <span className="shrink-0 text-salvia">
                          <IconeCheck />
                        </span>
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
