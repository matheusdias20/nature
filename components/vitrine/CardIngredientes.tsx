import Foto from "@/components/Foto";
import Revelar from "@/components/Revelar";
import Button from "@/components/Button";
import IconeSeta from "@/components/IconeSeta";

export default function CardIngredientes() {
  return (
    <>
    <section className="mx-auto hidden max-w-330 px-5 pt-5 md:block">
      <div className="flex flex-wrap items-center gap-12 rounded-[44px] bg-salvia p-8 sm:p-14">
        <Revelar atraso={0} className="flex flex-1 basis-105 flex-col gap-6">
          <span className="self-start rounded-full border border-salvia-clara px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
            Ingredientes naturais
          </span>
          <h2 className="m-0 font-titulo text-4xl leading-[1.05] font-normal tracking-[-0.02em] text-creme sm:text-[58px]">
            O melhor da natureza na sua pele
          </h2>
          <p className="m-0 max-w-110 text-salvia-clara">
            Calêndula, camomila, karité e aveia em fórmulas leves, pensadas
            para cuidar da pele todos os dias.
          </p>
          <Button
            href="/produtos"
            variante="claro"
            className="group min-h-12.5 gap-2 self-start rounded-full px-6 font-medium"
          >
            Conhecer os produtos
            <IconeSeta />
          </Button>
        </Revelar>

        <Revelar
          atraso={60}
          className="relative flex min-h-90 flex-1 basis-105 items-center justify-center sm:min-h-115"
        >
          {/* No mobile, este wrapper tem o mesmo tamanho da foto, para os
              cartões ficarem ancorados nela e nunca saírem da sua área.
              A partir de md, ele vira "contents" e some, voltando ao
              comportamento original (cartões ancorados no container maior). */}
          <div className="relative h-95 w-65 sm:h-105 sm:w-75 md:contents">
            <div className="h-95 w-65 overflow-hidden rounded-t-[150px] rounded-b-[28px] sm:h-105 sm:w-75">
              <Foto
                nome="retrato-arco.png"
                alt="Retrato de modelo com a mão no rosto, luz quente"
                proporcao="1 / 1"
                corFundo="bg-salvia-clara"
                sizes="(max-width: 640px) 260px, 300px"
                className="h-full w-full"
              />
            </div>

            <div className="absolute left-0 top-0 w-47.5 rounded-3xl bg-creme p-3">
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
                corFundo="bg-areia"
                sizes="190px"
                className="mt-2 h-21 w-full rounded-[14px]"
              />
            </div>

            <div className="absolute bottom-3 right-0 w-50 rounded-3xl bg-terracota p-4 text-foreground">
              <div className="font-titulo text-4xl leading-none">Natural</div>
              <div className="mt-1.5 text-[13px] leading-snug">
                Fórmulas de origem natural, sem exageros
              </div>
            </div>
          </div>
        </Revelar>
      </div>
    </section>

    <section className="mx-auto px-5 pt-5 md:hidden">
      <div className="flex flex-col gap-4.5 rounded-[32px] bg-salvia p-5">
        <span className="self-start rounded-full border border-salvia-clara px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
          Ingredientes naturais
        </span>
        <h2 className="m-0 font-titulo text-[38px] leading-[1.08] font-normal tracking-[-0.02em] text-creme">
          O melhor da natureza na sua pele
        </h2>
        <p className="m-0 text-[#DDE6D3]">
          Calêndula, camomila, karité e aveia em fórmulas leves, pensadas
          para cuidar da pele todos os dias.
        </p>
        <Button
          href="/produtos"
          variante="claro"
          className="min-h-12.5 w-fit gap-2 self-start rounded-full px-6 font-medium"
        >
          Conhecer os produtos
          <IconeSeta />
        </Button>

        <div className="mt-1.5 flex flex-col gap-3">
          <div className="mx-auto h-85 w-60 overflow-hidden rounded-t-[120px] rounded-b-[24px] bg-[#C5D3BB]">
            <Foto
              nome="retrato-arco.png"
              alt="Retrato de modelo com a mão no rosto, luz quente"
              proporcao="1 / 1"
              corFundo="bg-salvia-clara"
              sizes="240px"
              className="h-full w-full"
            />
          </div>

          <div className="flex items-stretch gap-2.5">
            <div className="min-w-0 flex-1 rounded-[20px] bg-creme p-2.5">
              <div className="flex items-center justify-between text-xs font-medium text-salvia">
                <span>Mais pedido</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-5.5 w-5.5 items-center justify-center rounded-full bg-salvia"
                >
                  <svg
                    width="11"
                    height="11"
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
                corFundo="bg-areia"
                sizes="150px"
                className="mt-1.5 h-16 w-full rounded-xl"
              />
            </div>

            <div className="min-w-0 flex-1 rounded-[20px] bg-terracota p-3.5 text-foreground">
              <div className="font-titulo text-[32px] leading-none">Natural</div>
              <div className="mt-1.5 text-[13px] leading-snug">
                Fórmulas de origem natural, sem exageros
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
