type Depoimento = {
  corFundo: string;
  corRotulo: string;
  corAvatar: string;
};

const DEPOIMENTOS: Depoimento[] = [
  { corFundo: "bg-salvia-clara", corRotulo: "text-salvia", corAvatar: "bg-creme" },
  { corFundo: "bg-white border border-borda", corRotulo: "text-terracota-texto", corAvatar: "bg-argila" },
  { corFundo: "bg-white border border-borda", corRotulo: "text-terracota-texto", corAvatar: "bg-[#E4EBDD]" },
];

function IconeSeta({ cor }: { cor: string }) {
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
    >
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export default function Depoimentos() {
  return (
    <section
      id="depoimentos"
      className="mx-auto max-w-[1320px] px-5 pt-16 sm:pt-[88px]"
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-5 px-5">
        <h2 className="m-0 font-titulo text-4xl font-normal tracking-[-0.02em] text-salvia sm:text-[56px]">
          O que as clientes dizem
        </h2>
        <div className="flex gap-2.5">
          <button
            type="button"
            aria-label="Anterior"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-[#CDBFAA]"
          >
            <IconeSeta cor="#2F4A3A" />
          </button>
          <button
            type="button"
            aria-label="Próximo"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-salvia"
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FAF6F0"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {DEPOIMENTOS.map((depoimento, indice) => (
          <div
            key={indice}
            className={`flex min-h-[280px] flex-col justify-between gap-8 rounded-[32px] p-8 ${depoimento.corFundo}`}
          >
            <div>
              <span
                className={`text-xs font-medium tracking-[0.08em] uppercase ${depoimento.corRotulo}`}
              >
                Depoimento
              </span>
              <p className="m-0 mt-3.5 font-titulo text-2xl leading-[1.3] text-[#1F2A24]">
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
