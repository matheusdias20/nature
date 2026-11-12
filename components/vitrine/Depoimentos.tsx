"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Revelar from "@/components/Revelar";
import Button from "@/components/Button";
import Foto from "@/components/Foto";
import { depoimentos, type Depoimento } from "@/lib/vitrine";

const INTERVALO_AUTOPLAY = 5000;
const DURACAO_ROLAGEM = 600;

const ESTILO_POR_DEPOIMENTO: Record<
  string,
  { corFundo: string; corRotulo: string }
> = {
  "leticia-m": {
    corFundo: "bg-salvia-clara border border-salvia-clara",
    corRotulo: "text-salvia",
  },
  "marta-s": {
    corFundo: "bg-white border border-borda",
    corRotulo: "text-terracota-texto",
  },
  "fernanda-l": {
    corFundo: "bg-salvia-clara border border-salvia-clara",
    corRotulo: "text-salvia",
  },
  "camila-r": {
    corFundo: "bg-white border border-borda",
    corRotulo: "text-terracota-texto",
  },
};

function suavizarSaida(progresso: number): number {
  return 1 - Math.pow(1 - progresso, 3);
}

function CartaoDepoimento({
  depoimento,
  ocultoParaLeitor = false,
}: {
  depoimento: Depoimento;
  ocultoParaLeitor?: boolean;
}) {
  const estilo = ESTILO_POR_DEPOIMENTO[depoimento.id];

  return (
    <div
      data-cartao
      aria-hidden={ocultoParaLeitor ? "true" : undefined}
      className={`flex h-full flex-col rounded-4xl p-8 ${estilo.corFundo}`}
    >
      <div className="flex-1">
        <span
          className={`text-xs font-medium tracking-[0.08em] uppercase ${estilo.corRotulo}`}
        >
          Depoimento
        </span>
        <p className="m-0 mt-3.5 font-titulo text-2xl leading-[1.3] text-foreground">
          {depoimento.texto}
        </p>
      </div>
      <div className="mt-auto flex items-center justify-between pt-8">
        <div className="flex items-center gap-3">
          <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full">
            <Foto
              nome={depoimento.foto}
              alt={`Foto ilustrativa de ${depoimento.nome}`}
              proporcao="1 / 1"
              sizes="44px"
              className="h-full w-full"
            />
          </span>
          <div className="leading-tight">
            <div className="font-medium">{depoimento.nome}</div>
            <div className="text-[13px] text-texto-secundario">
              {depoimento.detalhe}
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
  );
}

export default function Depoimentos() {
  const trilhaRef = useRef<HTMLDivElement>(null);
  const animandoRef = useRef(false);
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [pausado, setPausado] = useState(false);
  const [tocando, setTocando] = useState(false);
  const [reinicios, setReinicios] = useState(0);

  const prefereReduzido = useCallback(() => {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const atualizarEstado = useCallback(() => {
    const el = trilhaRef.current;
    if (!el) return;
    setPodeVoltar(el.scrollLeft > 4);
  }, []);

  const ajustarLoop = useCallback(() => {
    const el = trilhaRef.current;
    if (!el) return;
    const cicloLargura = el.scrollWidth / 2;
    if (el.scrollLeft >= cicloLargura - 1) {
      el.scrollLeft -= cicloLargura;
    }
  }, []);

  useEffect(() => {
    atualizarEstado();
    const el = trilhaRef.current;
    if (!el) return;

    function aoFinalizarRolagem() {
      ajustarLoop();
      atualizarEstado();
    }

    el.addEventListener("scroll", atualizarEstado, { passive: true });
    el.addEventListener("scrollend", aoFinalizarRolagem);
    window.addEventListener("resize", atualizarEstado);
    return () => {
      el.removeEventListener("scroll", atualizarEstado);
      el.removeEventListener("scrollend", aoFinalizarRolagem);
      window.removeEventListener("resize", atualizarEstado);
    };
  }, [atualizarEstado, ajustarLoop]);

  const mover = useCallback(
    (direcao: 1 | -1) => {
      const el = trilhaRef.current;
      if (!el || animandoRef.current) return;

      const cartao = el.querySelector<HTMLElement>("[data-cartao]");
      const largura = cartao ? cartao.offsetWidth + 20 : el.clientWidth;
      const deslocamento = direcao * largura;

      if (prefereReduzido()) {
        el.scrollLeft += deslocamento;
        ajustarLoop();
        atualizarEstado();
        return;
      }

      animandoRef.current = true;
      const inicio = el.scrollLeft;
      const inicioTempo = performance.now();

      function passo(agora: number) {
        const decorrido = agora - inicioTempo;
        const progresso = Math.min(decorrido / DURACAO_ROLAGEM, 1);
        el!.scrollLeft = inicio + deslocamento * suavizarSaida(progresso);

        if (progresso < 1) {
          requestAnimationFrame(passo);
        } else {
          animandoRef.current = false;
          ajustarLoop();
          atualizarEstado();
        }
      }

      requestAnimationFrame(passo);
    },
    [ajustarLoop, atualizarEstado, prefereReduzido],
  );

  function moverManual(direcao: 1 | -1) {
    mover(direcao);
    setReinicios((valor) => valor + 1);
  }

  useEffect(() => {
    if (prefereReduzido()) {
      return;
    }

    const id = window.setInterval(() => {
      if (!pausado && !tocando && document.visibilityState !== "hidden") {
        mover(1);
      }
    }, INTERVALO_AUTOPLAY);

    return () => window.clearInterval(id);
  }, [pausado, tocando, reinicios, mover, prefereReduzido]);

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
            onClick={() => moverManual(1)}
            className="h-12 w-12 rounded-full"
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
          className="carrossel-depoimentos grid grid-flow-col items-stretch gap-5 overflow-x-auto scroll-smooth p-2 scroll-p-2 auto-cols-[84vw] sm:auto-cols-[400px] snap-x snap-mandatory"
        >
          {depoimentos.map((depoimento) => (
            <div key={depoimento.id} className="snap-start">
              <CartaoDepoimento depoimento={depoimento} />
            </div>
          ))}
          {depoimentos.map((depoimento) => (
            <div key={`${depoimento.id}-copia`} className="snap-start">
              <CartaoDepoimento depoimento={depoimento} ocultoParaLeitor />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
