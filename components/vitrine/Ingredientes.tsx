import Foto from "@/components/Foto";

type Ingrediente = {
  nome: string;
  textura?: string;
};

const INGREDIENTES: Ingrediente[] = [
  { nome: "Calêndula", textura: "textura-calendula.jpg" },
  { nome: "Camomila", textura: "textura-camomila.jpg" },
  { nome: "Karité", textura: "textura-karite-aveia.jpg" },
  { nome: "Aveia", textura: "textura-karite-aveia.jpg" },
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
    <section
      aria-label="Ingredientes"
      className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-7 border-b border-borda px-5 py-9 sm:px-10"
    >
      <span className="text-[13px] font-medium tracking-[0.08em] text-texto-secundario uppercase">
        Feito com
      </span>
      {INGREDIENTES.map((ingrediente) => (
        <span
          key={ingrediente.nome}
          className="inline-flex items-center gap-2.5 font-titulo text-2xl text-salvia"
        >
          {ingrediente.textura ? (
            <span className="h-[22px] w-[22px] overflow-hidden rounded-full">
              <Foto
                nome={ingrediente.textura}
                alt={`Textura de ${ingrediente.nome}`}
                proporcao="1 / 1"
                corFundo="bg-argila"
                className="h-full w-full"
              />
            </span>
          ) : (
            <IconeFolha />
          )}
          {ingrediente.nome}
        </span>
      ))}
    </section>
  );
}
