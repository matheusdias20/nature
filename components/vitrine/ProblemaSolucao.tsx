import Link from "next/link";
import Foto from "@/components/Foto";
import Revelar from "@/components/Revelar";

function IconeSeta({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FAF6F0"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-200 ease-out ${className}`}
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export default function ProblemaSolucao() {
  return (
    <section
      id="solucao"
      className="mx-auto flex max-w-330 flex-wrap gap-5 px-5 pt-16 sm:pt-22"
    >
      <Revelar
        atraso={0}
        className="relative min-h-90 flex-1 basis-120 overflow-hidden rounded-[40px] sm:min-h-130"
      >
        <Foto
          nome="pele-seca.png"
          alt="Rosto de modelo com os olhos fechados, pele hidratada, fundo claro"
          proporcao="1 / 1"
          corFundo="bg-argila"
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="h-full w-full"
        />
        <span
          aria-hidden="true"
          className="absolute left-[46%] top-[38%] h-3.5 w-3.5 rounded-full border-2 border-salvia bg-creme"
        />
        <span
          aria-hidden="true"
          className="absolute left-[calc(46%+5px)] top-[calc(38%+14px)] h-27.5 border-l-[1.5px] border-dashed border-salvia"
        />
        <span className="absolute left-[calc(46%-48px)] top-[calc(38%+130px)] rounded-full bg-creme px-5 py-2 text-[15px] font-medium text-salvia">
          Pele seca
        </span>
      </Revelar>

      <Revelar
        atraso={150}
        className="flex flex-1 basis-120 flex-col justify-center gap-6 rounded-[40px] bg-ocre p-8 sm:p-14"
      >
        <span className="self-start rounded-full border border-foreground px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] uppercase">
          Problema e solução
        </span>
        <h2 className="m-0 font-titulo text-4xl leading-[1.05] font-normal tracking-[-0.02em] text-salvia sm:text-[56px]">
          A chave para uma rotina que não falha
        </h2>
        <p className="m-0 max-w-115 text-[#3F4A44]">
          Esquecer de repor o produto na hora certa quebra o cuidado com a
          pele. A Rose acompanha seus pedidos e avisa quando está na hora de
          repor, sem você precisar lembrar.
        </p>
        <Link
          href="/#contato"
          className="group inline-flex min-h-12.5 items-center gap-2 self-start rounded-full bg-salvia px-6 font-medium text-creme no-underline transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-none"
        >
          Falar com a Rose
          <IconeSeta className="group-hover:translate-x-0.75" />
        </Link>
      </Revelar>
    </section>
  );
}
