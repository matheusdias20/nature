import Foto from "@/components/Foto";
import Revelar from "@/components/Revelar";

type Dica = {
  texto: string;
  lado: "esquerda" | "direita";
  top: number;
  pontoEsquerda: number;
  pontoTopo: number;
};

const DICAS: Dica[] = [
  { texto: "Hidrate a pele", lado: "esquerda", top: 134, pontoEsquerda: 276, pontoTopo: 149 },
  { texto: "Limpe com suavidade", lado: "esquerda", top: 288, pontoEsquerda: 223, pontoTopo: 303 },
  { texto: "Proteja do sol", lado: "esquerda", top: 442, pontoEsquerda: 276, pontoTopo: 457 },
  { texto: "Esfolie com moderação", lado: "direita", top: 134, pontoEsquerda: 670, pontoTopo: 149 },
  { texto: "Repita a rotina à noite", lado: "direita", top: 288, pontoEsquerda: 723, pontoTopo: 303 },
  { texto: "Beba bastante água", lado: "direita", top: 442, pontoEsquerda: 670, pontoTopo: 457 },
];

function Pilula({ dica }: { dica: Dica }) {
  const estilo =
    dica.lado === "esquerda"
      ? { right: 697, top: dica.top }
      : { left: 697, top: dica.top };

  return (
    <span
      style={estilo}
      className="absolute whitespace-nowrap rounded-full border border-borda bg-creme px-5 py-2.5 text-base transition-colors duration-200 ease-out hover:bg-salvia-clara"
    >
      {dica.texto}
    </span>
  );
}

const PONTOS_CIRCULO_MOBILE = [
  { left: 36, top: 36 },
  { left: 0, top: 134 },
  { left: 36, top: 232 },
  { left: 232, top: 36 },
  { left: 268, top: 134 },
  { left: 232, top: 232 },
];

export default function Dicas() {
  return (
    <section id="dicas" className="mx-auto max-w-330 px-5 pt-5">
      <div className="hidden rounded-[44px] border border-borda bg-white px-6 py-16 sm:px-6 sm:py-18 md:block">
        <Revelar>
          <h2 className="mx-0 mb-10 text-center font-titulo text-4xl font-normal tracking-[-0.02em] text-salvia sm:text-[56px]">
            Dicas de cuidado
          </h2>
        </Revelar>

        <Revelar atraso={60}>
          <div className="overflow-x-auto">
            <div className="relative mx-auto h-155 w-240">
              <div
                aria-hidden="true"
                className="absolute left-57.5 top-15 h-125 w-125 rounded-full border-[1.5px] border-dashed border-[#CDBFAA]"
              />
              <div className="absolute left-1/2 top-1/2 h-68.75 w-68.75 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full">
                <Foto
                  nome="centro-orbita.png"
                  alt="Rosto em destaque, pescoço alongado"
                  proporcao="1 / 1"
                  corFundo="bg-salvia-clara"
                  sizes="275px"
                  className="h-full w-full"
                />
              </div>

              {DICAS.map((dica) => (
                <span
                  key={dica.texto}
                  aria-hidden="true"
                  style={{ left: dica.pontoEsquerda, top: dica.pontoTopo }}
                  className="absolute h-3.5 w-3.5 rounded-full bg-terracota"
                />
              ))}

              {DICAS.map((dica) => (
                <Pilula key={dica.texto} dica={dica} />
              ))}
            </div>
          </div>

          <p className="mx-auto mt-6 mb-0 max-w-130 text-center text-texto-secundario">
            Pequenos hábitos, repetidos todos os dias, fazem mais pela pele do
            que qualquer produto sozinho.
          </p>
        </Revelar>
      </div>

      <div className="flex flex-col gap-5 rounded-[32px] border border-borda bg-white px-4 py-8 md:hidden">
        <h2 className="m-0 font-titulo text-[36px] leading-[1.08] font-normal tracking-[-0.02em] text-salvia">
          Dicas de cuidado
        </h2>

        <div className="relative mx-auto h-70 w-70">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-[#CDBFAA]"
          />
          <div className="absolute left-17.5 top-7.5 h-55 w-35 overflow-hidden rounded-[70px]">
            <Foto
              nome="centro-orbita.png"
              alt="Rosto em destaque, pescoço alongado"
              proporcao="1 / 1"
              corFundo="bg-salvia-clara"
              sizes="140px"
              className="h-full w-full"
            />
          </div>

          {PONTOS_CIRCULO_MOBILE.map((ponto) => (
            <span
              key={`${ponto.left}-${ponto.top}`}
              aria-hidden="true"
              style={{ left: ponto.left, top: ponto.top }}
              className="absolute h-3 w-3 rounded-full bg-terracota"
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {DICAS.map((dica) => (
            <span
              key={dica.texto}
              className="flex min-h-12 items-center gap-2 rounded-full border border-borda bg-creme px-3.5 text-sm leading-tight"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-terracota" />
              {dica.texto}
            </span>
          ))}
        </div>

        <p className="m-0 text-center text-[15px] text-texto-secundario">
          Pequenos hábitos, repetidos todos os dias, fazem mais pela pele do
          que qualquer produto sozinho.
        </p>
      </div>
    </section>
  );
}
