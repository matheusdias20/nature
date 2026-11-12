import Foto from "@/components/Foto";

function IconeSeta() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2F4A3A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export default function CardIngredientes() {
  return (
    <section className="mx-auto max-w-[1320px] px-5 pt-5">
      <div className="flex flex-wrap items-center gap-12 rounded-[44px] bg-salvia p-8 sm:p-14">
        <div className="flex flex-1 basis-[420px] flex-col gap-6">
          <span className="self-start rounded-full border border-salvia-clara px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
            Ingredientes naturais
          </span>
          <h2 className="m-0 font-titulo text-4xl leading-[1.05] font-normal tracking-[-0.02em] text-creme sm:text-[58px]">
            O melhor da natureza na sua pele
          </h2>
          <p className="m-0 max-w-[440px] text-salvia-clara">
            Calêndula, camomila, karité e aveia em fórmulas leves, pensadas
            para cuidar da pele todos os dias.
          </p>
          <a
            href="#produtos"
            className="inline-flex min-h-[50px] items-center gap-2 self-start rounded-full bg-creme px-6 font-medium text-salvia no-underline"
          >
            Conhecer os produtos
            <IconeSeta />
          </a>
        </div>

        <div className="relative flex min-h-[360px] flex-1 basis-[420px] items-center justify-center sm:min-h-[460px]">
          <div className="h-[380px] w-[260px] overflow-hidden rounded-t-[150px] rounded-b-[28px] sm:h-[420px] sm:w-[300px]">
            <Foto
              nome="retrato-arco.png"
              alt="Retrato de modelo com a mão no rosto, luz quente"
              proporcao="1 / 1"
              corFundo="bg-salvia-clara"
              sizes="(max-width: 640px) 260px, 300px"
              className="h-full w-full"
            />
          </div>

          <div className="absolute left-0 top-0 w-[190px] rounded-3xl bg-creme p-3">
            <div className="flex items-center justify-between text-[13px] font-medium text-salvia">
              <span>Mais pedido</span>
              <span
                aria-hidden="true"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-salvia"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FAF6F0"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7M8 7h9v9" />
                </svg>
              </span>
            </div>
            <Foto
              nome="composicao-bancada.png"
              alt="Composição de produtos Naturê sobre bancada"
              proporcao="4 / 3"
              corFundo="bg-areia"
              sizes="190px"
              className="mt-2 h-[84px] rounded-[14px]"
            />
          </div>

          <div className="absolute bottom-3 right-0 w-[200px] rounded-3xl bg-terracota p-4 text-[#1F2A24]">
            <div className="font-titulo text-4xl leading-none">Natural</div>
            <div className="mt-1.5 text-[13px] leading-snug">
              Fórmulas de origem natural, sem exageros
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
