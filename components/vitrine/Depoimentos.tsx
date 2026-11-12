"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Revelar from "@/components/Revelar";
import Button from "@/components/Button";

type Depoimento = {
  corFundo: string;
  corRotulo: string;
  corAvatar: string;
};

const CORES_AVATAR_CARTAO_BRANCO = ["bg-argila", "bg-areia", "bg-ocre", "bg-borda"];

const DEPOIMENTOS: Depoimento[] = Array.from({ length: 6 }, (_, indice) => {
  const verde = indice % 2 === 0;
  return {
    corFundo: verde ? "bg-salvia-clara" : "bg-white border border-borda",
    corRotulo: verde ? "text-salvia" : "text-terracota-texto",
    corAvatar: verde
      ? "bg-creme"
      : CORES_AVATAR_CARTAO_BRANCO[
          Math.floor(indice / 2) % CORES_AVATAR_CARTAO_BRANCO.length
        ],
  };
});

const INTERVALO_AUTOPLAY = 6000;

export default function Depoimentos() {
  const trilhaRef = useRef<HTMLDivElement>(null);
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [podeAvancar, setPodeAvancar] = useState(true);
  const [pausado, setPausado] = useState(false);
  const [tocando, setTocando] = useState(false);
  const [reinicios, setReinicios] = useState(0);

  const atualizarEstado = useCallback(() => {
    const el = trilhaRef.current;
    if (!el) return;
    setPodeVoltar(el.scrollLeft > 4);
    setPodeAvancar(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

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
  }, [atualizarEstado]);

  const mover = useCallback((direcao: 1 | -1) => {
    const el = trilhaRef.current;
    if (!el) return;
    const cartao = el.querySelector<HTMLElement>("[data-cartao]");
    const largura = cartao ? cartao.offsetWidth + 20 : el.clientWidth;

    if (
      direcao === 1 &&
      el.scrollLeft >= el.scrollWidth - el.clientWidth - 4
    ) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }

    el.scrollBy({ left: direcao * largura, behavior: "smooth" });
  }, []);

  function moverManual(direcao: 1 | -1) {
    mover(direcao);
    setReinicios((valor) => valor + 1);
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const id = window.setInterval(() => {
      if (!pausado && !tocando && document.visibilityState !== "hidden") {
        mover(1);
      }
    }, INTERVALO_AUTOPLAY);

    return () => window.clearInterval(id);
  }, [pausado, tocando, reinicios, mover]);

  function aoDesfocar(evento: React.FocusEvent<HTMLDivElement>) {
    if (!evento.currentTarget.contains(evento.relatedTarget as Node | null)) {
      setPausado(false);
    }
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
          <Button
            variante="contorno"
            aria-label="Depoimento anterior"
            disabled={!podeVoltar}
            onClick={() => moverManual(-1)}
            className="h-12 w-12 rounded-full disabled:opacity-40 disabled:cursor-not-allowed"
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
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </Button>
          <Button
            aria-label="Próximo depoimento"
            disabled={!podeAvancar}
            onClick={() => moverManual(1)}
            className="h-12 w-12 rounded-full disabled:opacity-40 disabled:cursor-not-allowed"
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
          </Button>
        </div>
      </div>

      <div
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
        onFocus={() => setPausado(true)}
        onBlur={aoDesfocar}
      >
        <div
          ref={trilhaRef}
          onTouchStart={() => setTocando(true)}
          onTouchEnd={() => setTocando(false)}
          className="carrossel-depoimentos flex items-stretch gap-5 overflow-x-auto scroll-smooth px-5 pb-2 snap-x snap-mandatory"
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
      </div>
    </section>
  );
}
