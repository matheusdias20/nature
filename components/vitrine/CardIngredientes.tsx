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
      stroke="#2F4A3A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-200 ease-out ${className}`}
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export default function CardIngredientes() {
  return (
    <section className="mx-auto max-w-330 px-5 pt-5">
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
          <Link
            href="/produtos"
            className="group inline-flex min-h-12.5 items-center gap-2 self-start rounded-full bg-creme px-6 font-medium text-salvia no-underline transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-none"
          >
            Conhecer os produtos
            <IconeSeta className="group-hover:translate-x-0.75" />
          </Link>
        </Revelar>

        <Revelar
          atraso={150}
          className="relative flex min-h-90 flex-1 basis-105 items-center justify-center sm:min-h-115"
        >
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

          <div
            className="flutuar absolute left-0 top-0 w-47.5 rounded-3xl bg-creme p-3"
            style={{ animationDelay: "0.5s" }}
          >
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

          <div
            className="flutuar absolute bottom-3 right-0 w-50 rounded-3xl bg-terracota p-4 text-foreground"
            style={{ animationDelay: "3s" }}
          >
            <div className="font-titulo text-4xl leading-none">Natural</div>
            <div className="mt-1.5 text-[13px] leading-snug">
              Fórmulas de origem natural, sem exageros
            </div>
          </div>
        </Revelar>
      </div>
    </section>
  );
}
