import Foto from "@/components/Foto";
import Revelar from "@/components/Revelar";

type Ingrediente = {
  nome: string;
  textura?: string;
};

const INGREDIENTES: Ingrediente[] = [
  { nome: "Calêndula", textura: "textura-calendula.png" },
  { nome: "Camomila", textura: "textura-camomila.png" },
  { nome: "Karité", textura: "textura-karite-aveia.png" },
  { nome: "Aveia", textura: "textura-karite-aveia.png" },
  { nome: "Amêndoas" },
];

function IconeFolha() {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#C8734F"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 19C5 9 11 4 20 4 20 13 15 19 5 19Z" />
      <path d="M5 19L13 11" />
    </svg>
  );
}

export default function Ingredientes() {
  return (
    <section aria-label="Ingredientes">
      <Revelar className="mx-auto flex max-w-330 flex-wrap items-center gap-7 border-b border-borda px-5 py-9 sm:px-10">
        <span className="text-[13px] font-medium tracking-[0.08em] text-texto-secundario uppercase">
          Feito com
        </span>
        {INGREDIENTES.map((ingrediente) => (
          <span
            key={ingrediente.nome}
            className="inline-flex items-center gap-2.5 font-titulo text-2xl text-salvia"
          >
            {ingrediente.textura ? (
              <span className="h-5.5 w-5.5 overflow-hidden rounded-full">
                <Foto
                  nome={ingrediente.textura}
                  alt={`Textura de ${ingrediente.nome}`}
                  proporcao="1 / 1"
                  corFundo="bg-argila"
                  sizes="22px"
                  className="h-full w-full"
                />
              </span>
            ) : (
              <IconeFolha />
            )}
            {ingrediente.nome}
          </span>
        ))}
      </Revelar>
    </section>
  );
}
