import Foto from "@/components/Foto";

function IconeSeta({ cor }: { cor: string }) {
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
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export default function Hero() {
  return (
    <div className="flex flex-wrap items-stretch gap-12">
      <div className="flex flex-1 basis-[560px] flex-col justify-end gap-7">
        <div className="flex flex-wrap gap-2.5">
          <span className="rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
            Cosméticos naturais
          </span>
          <span className="rounded-full bg-creme px-3.5 py-1.5 text-[13px] text-salvia">
            Atendimento pelo WhatsApp
          </span>
        </div>

        <h1 className="font-titulo text-[48px] leading-[1] font-normal tracking-[-0.025em] text-salvia sm:text-[64px] lg:text-[88px]">
          Cuidado natural para a sua pele
        </h1>

        <p className="max-w-[480px] text-lg text-[#3F4A44]">
          Cosméticos de origem natural, indicados por uma consultora que
          conhece você pelo nome e avisa na hora de repor.
        </p>

        <div className="flex flex-wrap gap-3.5">
          <a
            href="#produtos"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-salvia px-7 font-medium text-creme no-underline"
          >
            Ver produtos
          </a>
          <a
            href="#contato"
            className="inline-flex min-h-[52px] items-center rounded-full border-[1.5px] border-salvia px-7 font-medium text-salvia no-underline"
          >
            Falar com a Rose
          </a>
        </div>
      </div>

      <div className="relative min-h-[420px] flex-1 basis-[460px] sm:min-h-[600px]">
        <div className="absolute inset-0 overflow-hidden rounded-[36px] bg-[#C5D3BB]">
          <Foto
            nome="modelo-principal.png"
            alt="Modelo com pele luminosa, em ambiente com luz natural e fundo suave"
            corFundo="bg-[#C5D3BB]"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="h-full w-full"
          />
        </div>

        <div className="absolute -left-7 top-9 flex w-[260px] items-center gap-3 rounded-3xl bg-white p-3 sm:-left-10 sm:w-[270px]">
          <div className="h-[76px] w-[76px] flex-shrink-0 overflow-hidden rounded-2xl">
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
          <a
            href="#dicas"
            aria-label="Ver dicas"
            className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-salvia"
          >
            <IconeSeta cor="#FAF6F0" />
          </a>
        </div>

        <div className="absolute bottom-5 right-5 w-[250px] rounded-3xl bg-creme p-4 text-left">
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
