import Foto from "@/components/Foto";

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
      className="absolute whitespace-nowrap rounded-full border border-borda bg-creme px-5 py-2.5 text-base"
    >
      {dica.texto}
    </span>
  );
}

export default function Dicas() {
  return (
    <section id="dicas" className="mx-auto max-w-[1320px] px-5 pt-5">
      <div className="rounded-[44px] border border-borda bg-white px-6 py-16 sm:px-6 sm:py-[72px]">
        <h2 className="mx-0 mb-10 text-center font-titulo text-4xl font-normal tracking-[-0.02em] text-salvia sm:text-[56px]">
          <span
            aria-hidden="true"
            className="mr-3 inline-flex h-9 w-9 overflow-hidden rounded-full align-middle"
          >
            <Foto
              nome="thumb-dica.jpg"
              alt="Miniatura de dica de cuidado"
              proporcao="1 / 1"
              corFundo="bg-salvia-clara"
              className="h-full w-full"
            />
          </span>
          Dicas de cuidado
        </h2>

        <div className="hidden overflow-x-auto md:block">
          <div className="relative mx-auto h-[620px] w-[960px]">
            <div
              aria-hidden="true"
              className="absolute left-[230px] top-[60px] h-[500px] w-[500px] rounded-full border-[1.5px] border-dashed border-[#CDBFAA]"
            />
            <div className="absolute left-[370px] top-[150px] h-[320px] w-[220px] overflow-hidden rounded-full">
              <Foto
                nome="centro-orbita.jpg"
                alt="Rosto em destaque, pescoço alongado"
                proporcao="11 / 16"
                corFundo="bg-salvia-clara"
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

        <ul className="m-0 flex flex-col gap-3 p-0 md:hidden">
          {DICAS.map((dica) => (
            <li key={dica.texto} className="list-none">
              <span className="block w-full rounded-full border border-borda bg-creme px-5 py-2.5 text-center text-base">
                {dica.texto}
              </span>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-6 mb-0 max-w-[520px] text-center text-texto-secundario">
          Pequenos hábitos, repetidos todos os dias, fazem mais pela pele do
          que qualquer produto sozinho.
        </p>
      </div>
    </section>
  );
}
