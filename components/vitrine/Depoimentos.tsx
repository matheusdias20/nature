"use client";

import { useEffect, useRef, useState } from "react";
import Revelar from "@/components/Revelar";
import { CURVA_SUAVE, FOCO_BOTAO } from "@/lib/estilos";

type Depoimento = {
  corFundo: string;
  corRotulo: string;
  corAvatar: string;
};

const CORES_AVATAR = [
  "bg-creme",
  "bg-argila",
  "bg-areia",
  "bg-ocre",
  "bg-salvia-clara",
  "bg-borda",
];

const DEPOIMENTOS: Depoimento[] = Array.from({ length: 6 }, (_, indice) => ({
  corFundo:
    indice % 2 === 0 ? "bg-salvia-clara" : "bg-white border border-borda",
  corRotulo: indice % 2 === 0 ? "text-salvia" : "text-terracota-texto",
  corAvatar: CORES_AVATAR[indice],
}));

function IconeSeta({ cor, className = "" }: { cor: string; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={cor}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

const SETA_CARROSSEL = `transition-[transform,background-color,color] duration-300 ${CURVA_SUAVE} enabled:hover:scale-[1.06] enabled:hover:bg-salvia enabled:hover:text-creme disabled:opacity-40 disabled:cursor-not-allowed ${FOCO_BOTAO}`;

export default function Depoimentos() {
  const trilhaRef = useRef<HTMLDivElement>(null);
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [podeAvancar, setPodeAvancar] = useState(true);

  function atualizarEstado() {
    const el = trilhaRef.current;
    if (!el) return;
    setPodeVoltar(el.scrollLeft > 4);
    setPodeAvancar(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }

  useEffect(() => {
    atualizarEstado();
    const el = trilhaRef.current;
    if (!el) return;

    el.addEventListener("scroll", atualizarEstado, { passive: true });
    window.addEventListener("resize", atualizarEstado);
    return () => {
      el.removeEventListener("scroll", atualizarEstado);
      window.removeEventListener("resize", atualizarEstado);
    };
  }, []);

  function mover(direcao: 1 | -1) {
    const el = trilhaRef.current;
    if (!el) return;
    const cartao = el.querySelector<HTMLElement>("[data-cartao]");
    const largura = cartao ? cartao.offsetWidth + 20 : el.clientWidth;
    el.scrollBy({ left: direcao * largura, behavior: "smooth" });
  }

  return (
    <section
      id="depoimentos"
      className="mx-auto max-w-330 px-5 pt-16 sm:pt-22"
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-5 px-5">
        <Revelar>
          <h2 className="m-0 font-titulo text-4xl font-normal tracking-[-0.02em] text-salvia sm:text-[56px]">
            O que as clientes dizem
          </h2>
        </Revelar>
        <div className="flex gap-2.5">
          <button
            type="button"
            aria-label="Depoimento anterior"
            disabled={!podeVoltar}
            onClick={() => mover(-1)}
            className={`inline-flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-[#CDBFAA] text-salvia ${SETA_CARROSSEL}`}
          >
            <IconeSeta cor="currentColor" />
          </button>
          <button
            type="button"
            aria-label="Próximo depoimento"
            disabled={!podeAvancar}
            onClick={() => mover(1)}
            className={`inline-flex h-12 w-12 items-center justify-center rounded-full bg-salvia text-creme ${SETA_CARROSSEL}`}
          >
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
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={trilhaRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-2"
      >
        {DEPOIMENTOS.map((depoimento, indice) => (
          <div
            key={indice}
            data-cartao
            className={`flex h-full min-h-70 shrink-0 basis-full snap-start flex-col justify-between gap-8 rounded-4xl p-8 sm:basis-[calc((100%-2.5rem)/3)] ${depoimento.corFundo}`}
          >
            <div>
              <span
                className={`text-xs font-medium tracking-[0.08em] uppercase ${depoimento.corRotulo}`}
              >
                Depoimento
              </span>
              <p className="m-0 mt-3.5 font-titulo text-2xl leading-[1.3] text-foreground">
                Espaço para o depoimento de uma cliente atendida pela Rose.
              </p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`h-11 w-11 rounded-full ${depoimento.corAvatar}`}
                />
                <div className="leading-tight">
                  <div className="font-medium">Nome da cliente</div>
                  <div className="text-[13px] text-texto-secundario">
                    Cliente
                  </div>
                </div>
              </div>
              <span
                aria-hidden="true"
                className="font-titulo text-6xl leading-[0.6] text-salvia"
              >
                &rdquo;
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
