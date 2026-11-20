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
      stroke="var(--color-terracota)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 19C5 9 11 4 20 4 20 13 15 19 5 19Z" />
      <path d="M5 19L13 11" />
    </svg>
  );
}

const ESPACAMENTO_ITEM_PX = 32;
const REPETICOES_POR_GRUPO = 6;
const GRUPOS = [0, 1];

function ItemIngrediente({
  ingrediente,
  oculto,
}: {
  ingrediente: Ingrediente;
  oculto: boolean;
}) {
  return (
    <span
      aria-hidden={oculto ? "true" : undefined}
      style={{ marginRight: ESPACAMENTO_ITEM_PX }}
      className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-titulo text-2xl text-salvia"
    >
      {ingrediente.textura ? (
        <span className="h-5.5 w-5.5 shrink-0 overflow-hidden rounded-full">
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
  );
}

export default function Ingredientes() {
  return (
    <section aria-label="Ingredientes">
      <Revelar className="mx-auto flex max-w-330 flex-col gap-4 border-b border-borda px-5 py-9 sm:px-10 md:flex-row md:items-center md:gap-7">
        <span className="shrink-0 text-[13px] font-medium tracking-[0.08em] text-texto-secundario uppercase">
          Feito com
        </span>
        <div className="faixa-ingredientes min-w-0 overflow-hidden md:flex-1">
          <div className="faixa-ingredientes-trilho flex w-max whitespace-nowrap">
            {GRUPOS.map((grupo) => (
              <div key={grupo} className="faixa-ingredientes-grupo flex shrink-0">
                {Array.from({ length: REPETICOES_POR_GRUPO }).flatMap(
                  (_, repeticao) =>
                    INGREDIENTES.map((ingrediente, indiceIngrediente) => (
                      <ItemIngrediente
                        key={`${grupo}-${repeticao}-${indiceIngrediente}`}
                        ingrediente={ingrediente}
                        oculto={!(grupo === 0 && repeticao === 0)}
                      />
                    )),
                )}
              </div>
            ))}
          </div>
        </div>
      </Revelar>
    </section>
  );
}
