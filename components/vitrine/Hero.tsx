import Foto from "@/components/Foto";
import Button from "@/components/Button";
import IconeSeta from "@/components/IconeSeta";

function IconeRelogio({
  className = "",
  tamanho = 18,
}: {
  className?: string;
  tamanho?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--color-terracota-texto)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export default function Hero() {
  return (
    <>
    <div className="animar-entrada-hero hidden items-stretch gap-12 md:flex md:flex-wrap">
      <div className="flex flex-1 basis-140 flex-col justify-end gap-7">
        <div className="flex flex-wrap gap-2.5">
          <span className="rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
            Cosméticos naturais
          </span>
          <span className="rounded-full bg-creme px-3.5 py-1.5 text-[13px] text-salvia">
            Atendimento pelo WhatsApp
          </span>
        </div>

        <h1 className="font-titulo text-5xl leading-none font-normal tracking-tight text-salvia sm:text-[64px] lg:text-[88px]">
          Cuidado natural para a sua pele
        </h1>

        <p className="max-w-120 text-lg text-texto-corpo">
          Cosméticos de origem natural, indicados por uma consultora que
          conhece você pelo nome e avisa na hora de repor.
        </p>

        <div className="flex flex-wrap gap-3.5">
          <Button href="/#produtos" className="min-h-13 rounded-full px-7 font-medium">
            Ver produtos
          </Button>
          <Button
            href="/#contato"
            variante="contorno"
            className="min-h-13 rounded-full px-7 font-medium"
          >
            Falar com a Rose
          </Button>
        </div>
      </div>

      <div className="relative min-h-105 flex-1 basis-115 sm:min-h-150">
        <div className="absolute inset-0 overflow-hidden rounded-[36px] bg-salvia-clara-3">
          <Foto
            nome="modelo-principal.png"
            alt="Modelo com pele luminosa, em ambiente com luz natural e fundo suave"
            corFundo="bg-salvia-clara-3"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="h-full w-full"
            prioridade
          />
        </div>

        <div className="absolute -left-7 top-9 flex w-65 items-center gap-3 rounded-3xl bg-white p-3 sm:-left-10 sm:w-67.5">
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
          <Button
            href="/#dicas"
            aria-label="Ver dicas"
            className="group h-11 w-11 shrink-0 rounded-full md:h-9 md:w-9"
          >
            <IconeSeta />
          </Button>
        </div>

        <div className="absolute bottom-5 right-5 w-62.5 rounded-3xl bg-creme p-4 text-left">
          <div className="flex items-center gap-2 text-[13px] font-medium text-terracota-texto">
            <IconeRelogio />
            Aviso de recompra
          </div>
          <div className="mt-1.5 text-[15px] leading-snug">
            A Rose lembra você na hora certa de repor.
          </div>
        </div>
      </div>
    </div>

    <div className="animar-entrada-hero flex flex-col gap-5 md:hidden">
      <div className="flex flex-wrap gap-2">
        <span className="self-start rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
          Cosméticos naturais
        </span>
        <span className="rounded-full bg-creme px-3.5 py-1.5 text-[13px] text-salvia">
          Atendimento pelo WhatsApp
        </span>
      </div>

      <h1 className="font-titulo text-[44px] leading-[1.02] font-normal tracking-tight text-salvia">
        Cuidado natural para a sua pele
      </h1>

      <p className="m-0 text-[17px] text-texto-corpo">
        Cosméticos de origem natural, indicados por uma consultora que
        conhece você pelo nome e avisa na hora de repor.
      </p>

      <div className="flex flex-col gap-2.5">
        <Button href="/#produtos" className="min-h-13 w-full justify-center rounded-full px-7 font-medium">
          Ver produtos
        </Button>
        <Button
          href="/#contato"
          variante="contorno"
          className="min-h-13 w-full justify-center rounded-full px-7 font-medium"
        >
          Falar com a Rose
        </Button>
      </div>

      <div className="h-80 overflow-hidden rounded-[28px] bg-salvia-clara-3">
        <Foto
          nome="modelo-principal.png"
          alt="Modelo com pele luminosa, em ambiente com luz natural e fundo suave"
          corFundo="bg-salvia-clara-3"
          sizes="100vw"
          className="h-full w-full"
          prioridade
        />
      </div>

      <div className="flex gap-2.5">
        <div className="flex min-w-0 flex-1 flex-col gap-2 rounded-[22px] bg-white p-3">
          <span className="h-13.5 shrink-0 overflow-hidden rounded-[14px]">
            <Foto
              nome="maos-creme.png"
              alt="Mãos aplicando creme hidratante"
              proporcao="1 / 1"
              corFundo="bg-argila"
              sizes="160px"
              className="h-full w-full"
            />
          </span>
          <span className="leading-tight">
            <span className="block text-xs font-medium text-terracota-texto">
              Dica da semana
            </span>
            <span className="text-sm font-medium">
              Hidrate a pele todos os dias
            </span>
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5 rounded-[22px] bg-creme p-3.5 leading-tight">
          <span className="flex items-center gap-1.5 text-xs font-medium text-terracota-texto">
            <IconeRelogio tamanho={16} />
            Aviso de recompra
          </span>
          <span className="text-[15px]">
            A Rose lembra você na hora certa de repor.
          </span>
        </div>
      </div>
    </div>
    </>
  );
}
