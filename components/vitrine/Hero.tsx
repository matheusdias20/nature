import Link from "next/link";
import Foto from "@/components/Foto";
import {
  BOTAO_ESCURO,
  CAMADA_CONTORNO,
  FOCO_BOTAO,
  SETA_BOTAO,
  TEXTO_CONTORNO,
} from "@/lib/estilos";

function IconeSeta({ cor, className = "" }: { cor: string; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke={cor}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export default function Hero() {
  return (
    <div className="flex flex-wrap items-stretch gap-12">
      <div className="flex flex-1 basis-140 flex-col justify-end gap-7">
        <div
          className="animar-entrada flex flex-wrap gap-2.5"
          style={{ animationDelay: "0ms" }}
        >
          <span className="rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
            Cosméticos naturais
          </span>
          <span className="rounded-full bg-creme px-3.5 py-1.5 text-[13px] text-salvia">
            Atendimento pelo WhatsApp
          </span>
        </div>

        <h1
          className="animar-entrada font-titulo text-5xl leading-none font-normal tracking-tight text-salvia sm:text-[64px] lg:text-[88px]"
          style={{ animationDelay: "100ms" }}
        >
          Cuidado natural para a sua pele
        </h1>

        <p
          className="animar-entrada max-w-120 text-lg text-[#3F4A44]"
          style={{ animationDelay: "200ms" }}
        >
          Cosméticos de origem natural, indicados por uma consultora que
          conhece você pelo nome e avisa na hora de repor.
        </p>

        <div
          className="animar-entrada flex flex-wrap gap-3.5"
          style={{ animationDelay: "300ms" }}
        >
          <Link
            href="/#produtos"
            className={`inline-flex min-h-13 items-center gap-2 rounded-full bg-salvia px-7 font-medium text-creme no-underline ${BOTAO_ESCURO}`}
          >
            Ver produtos
          </Link>
          <Link
            href="/#contato"
            className={`group relative inline-flex min-h-13 items-center overflow-hidden rounded-full border-[1.5px] border-salvia px-7 font-medium no-underline ${FOCO_BOTAO}`}
          >
            <span aria-hidden="true" className={CAMADA_CONTORNO} />
            <span className={TEXTO_CONTORNO}>Falar com a Rose</span>
          </Link>
        </div>
      </div>

      <div
        className="animar-entrada relative min-h-105 flex-1 basis-115 sm:min-h-150"
        style={{ animationDelay: "400ms" }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-[36px] bg-[#C5D3BB]">
          <Foto
            nome="modelo-principal.png"
            alt="Modelo com pele luminosa, em ambiente com luz natural e fundo suave"
            corFundo="bg-[#C5D3BB]"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="h-full w-full"
          />
        </div>

        <div
          className="flutuar absolute -left-7 top-9 flex w-65 items-center gap-3 rounded-3xl bg-white p-3 sm:-left-10 sm:w-67.5"
          style={{ animationDelay: "0s" }}
        >
          <div className="h-19 w-19 shrink-0 overflow-hidden rounded-2xl">
            <Foto
              nome="maos-creme.png"
              alt="Mãos aplicando creme hidratante"
              proporcao="1 / 1"
              corFundo="bg-argila"
              sizes="76px"
              className="h-full w-full"
            />
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="text-xs font-medium text-terracota-texto">
              Dica da semana
            </div>
            <div className="text-[15px] font-medium">
              Hidrate a pele todos os dias
            </div>
          </div>
          <Link
            href="/#dicas"
            aria-label="Ver dicas"
            className={`group inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-salvia ${BOTAO_ESCURO}`}
          >
            <IconeSeta cor="#FAF6F0" className={SETA_BOTAO} />
          </Link>
        </div>

        <div
          className="flutuar absolute bottom-5 right-5 w-62.5 rounded-3xl bg-creme p-4 text-left"
          style={{ animationDelay: "2s" }}
        >
          <div className="flex items-center gap-2 text-[13px] font-medium text-terracota-texto">
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#A9502F"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7.5V12l3 2" />
            </svg>
            Aviso de recompra
          </div>
          <div className="mt-1.5 text-[15px] leading-snug">
            A Rose lembra você na hora certa de repor.
          </div>
        </div>
      </div>
    </div>
  );
}
