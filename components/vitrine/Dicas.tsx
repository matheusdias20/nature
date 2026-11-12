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
      className="absolute whitespace-nowrap rounded-full border border-borda bg-creme px-5 py-2.5 text-base transition-[transform,background-color] duration-200 ease-out hover:scale-[1.04] hover:bg-salvia-clara"
    >
      {dica.texto}
    </span>
  );
}

export default function Dicas() {
  return (
    <section id="dicas" className="mx-auto max-w-330 px-5 pt-5">
      <div className="rounded-[44px] border border-borda bg-white px-6 py-16 sm:px-6 sm:py-18">
        <Revelar>
          <h2 className="mx-0 mb-10 text-center font-titulo text-4xl font-normal tracking-[-0.02em] text-salvia sm:text-[56px]">
            Dicas de cuidado
          </h2>
        </Revelar>

        <Revelar atraso={100}>
          <div className="hidden overflow-x-auto md:block">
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

              {DICAS.map((dica, indice) => (
                <span
                  key={dica.texto}
                  aria-hidden="true"
                  style={{
                    left: dica.pontoEsquerda,
                    top: dica.pontoTopo,
                    animationDelay: `${indice * 0.3}s`,
                  }}
                  className="pulsar absolute h-3.5 w-3.5 rounded-full bg-terracota"
                />
              ))}

              {DICAS.map((dica) => (
                <Pilula key={dica.texto} dica={dica} />
              ))}
            </div>
          </div>

          <ul className="m-0 flex flex-col gap-3 p-0 md:hidden">
            {DICAS.map((dica) => (
              <li key={dica.texto} className="list-none">
                <span className="block w-full rounded-full border border-borda bg-creme px-5 py-2.5 text-center text-base transition-[transform,background-color] duration-200 ease-out hover:scale-[1.04] hover:bg-salvia-clara">
                  {dica.texto}
                </span>
              </li>
            ))}
          </ul>

          <p className="mx-auto mt-6 mb-0 max-w-130 text-center text-texto-secundario">
            Pequenos hábitos, repetidos todos os dias, fazem mais pela pele do
            que qualquer produto sozinho.
          </p>
        </Revelar>
      </div>
    </section>
  );
}
