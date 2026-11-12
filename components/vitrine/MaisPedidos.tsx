import Foto from "@/components/Foto";
import { produtosVitrine } from "@/lib/vitrine";

function formatarPreco(preco: number): string {
  return preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function IconeSeta() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export default function MaisPedidos() {
  const [destaque, ...demais] = produtosVitrine;
  const secundarios = demais.slice(0, 3);

  return (
    <section
      id="produtos"
      className="mx-auto max-w-[1320px] px-5 pt-16 sm:pt-[88px]"
    >
      <div className="mb-9 flex flex-wrap items-center justify-between gap-5 px-5">
        <div className="flex gap-2">
          <button
            type="button"
            className="min-h-11 rounded-full bg-salvia px-5 text-[15px] font-medium text-creme"
          >
            Todos
          </button>
          <button
            type="button"
            className="min-h-11 rounded-full px-5 text-[15px] text-salvia"
          >
            Rosto
          </button>
          <button
            type="button"
            className="min-h-11 rounded-full px-5 text-[15px] text-salvia"
          >
            Corpo
          </button>
        </div>

        <h2 className="font-titulo text-4xl font-normal tracking-[-0.02em] text-salvia sm:text-[56px]">
          Os mais pedidos
        </h2>

        <a
          href="#produtos"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] border-salvia px-5 text-[15px] font-medium text-salvia no-underline"
        >
          Ver todos
          <IconeSeta />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[32px] border border-borda bg-borda sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-5 bg-white p-8 sm:col-span-2 sm:row-span-2">
          <div className="relative min-h-[360px] flex-1 overflow-hidden rounded-3xl">
            <Foto
              nome={destaque.imagem}
              alt={destaque.nome}
              proporcao="4 / 3"
              corFundo="bg-salvia-clara"
              sizes="(max-width: 640px) 100vw, 50vw"
              className="h-full w-full"
            />
            <span className="absolute left-4 top-4 rounded-full bg-terracota px-3 py-1 text-[13px] font-medium text-[#1F2A24]">
              Mais pedido
            </span>
          </div>
          <div>
            <h3 className="m-0 font-titulo text-3xl font-medium">
              {destaque.nome}
            </h3>
            <p className="mt-1 mb-0 text-texto-secundario">
              {destaque.descricaoCurta}
            </p>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-titulo text-[28px] text-salvia">
              {formatarPreco(destaque.preco)}
            </span>
            <span className="text-texto-secundario">{destaque.tamanho}</span>
          </div>
        </div>

        {secundarios.map((produto) => (
          <div
            key={produto.id}
            className="flex min-h-[300px] flex-col gap-3 bg-white p-5"
          >
            <Foto
              nome={produto.imagem}
              alt={produto.nome}
              proporcao="4 / 3"
              corFundo="bg-areia"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="min-h-[140px] flex-1 rounded-2xl"
            />
            <div>
              <div className="font-titulo text-lg font-medium">
                {produto.nome}
              </div>
              <div className="text-sm text-texto-secundario">
                {produto.descricaoCurta}
              </div>
            </div>
            <div className="flex justify-between text-[15px]">
              <span className="font-medium">{formatarPreco(produto.preco)}</span>
              <span className="text-texto-secundario">{produto.tamanho}</span>
            </div>
          </div>
        ))}

        <div className="flex min-h-[300px] items-center justify-center bg-salvia p-5">
          <a
            href="#produtos"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-creme px-7 font-medium text-salvia no-underline"
          >
            Ver mais
            <IconeSeta />
          </a>
        </div>
      </div>
    </section>
  );
}
