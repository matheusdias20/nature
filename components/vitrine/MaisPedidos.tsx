"use client";

import { useState } from "react";
import Foto from "@/components/Foto";
import Revelar from "@/components/Revelar";
import Button from "@/components/Button";
import IconeSeta from "@/components/IconeSeta";
import { filtrarPorCategoria, produtosVitrine } from "@/lib/vitrine";

type Filtro = "todos" | "rosto" | "corpo";

const FILTROS: { valor: Filtro; rotulo: string }[] = [
  { valor: "todos", rotulo: "Todos" },
  { valor: "rosto", rotulo: "Rosto" },
  { valor: "corpo", rotulo: "Corpo" },
];

function formatarPreco(preco: number): string {
  const [parteInteira, parteDecimal] = preco.toFixed(2).split(".");
  const milhares = parteInteira.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `R$ ${milhares},${parteDecimal}`;
}

export default function MaisPedidos() {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [fase, setFase] = useState<"estavel" | "saindo" | "entrando">(
    "estavel",
  );

  const [destaque, ...demais] = produtosVitrine;
  const secundarios = demais.slice(0, 3);
  const produtosFiltrados = filtrarPorCategoria(
    filtro === "todos" ? "todos" : filtro,
  );

  function selecionar(novo: Filtro) {
    if (novo === filtro || fase !== "estavel") return;

    setFase("saindo");
    window.setTimeout(() => {
      setFiltro(novo);
      setFase("entrando");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setFase("estavel"));
      });
    }, 150);
  }

  const classeTransicao =
    fase === "saindo"
      ? "opacity-0 transition-opacity duration-150 ease-out"
      : fase === "entrando"
        ? "translate-y-3 opacity-0 transition-[opacity,transform] duration-300 ease-out"
        : "translate-y-0 opacity-100 transition-[opacity,transform] duration-300 ease-out";

  return (
    <section id="produtos" className="mx-auto max-w-330 px-5 pt-16 sm:pt-22">
      <div className="mb-9 hidden flex-wrap items-center justify-between gap-5 px-5 md:flex">
        <div className="flex gap-2">
          {FILTROS.map((item) => {
            const ativo = item.valor === filtro;
            return (
              <button
                key={item.valor}
                type="button"
                aria-pressed={ativo}
                onClick={() => selecionar(item.valor)}
                className={`min-h-11 rounded-full px-5 text-[15px] font-medium transition-colors duration-200 ease-out ${
                  ativo
                    ? "bg-salvia text-creme"
                    : "bg-transparent text-salvia hover:bg-salvia-clara"
                }`}
              >
                {item.rotulo}
              </button>
            );
          })}
        </div>

        <Revelar>
          <h2 className="font-titulo text-4xl font-normal tracking-[-0.02em] text-salvia sm:text-[56px]">
            Os mais pedidos
          </h2>
        </Revelar>

        <Button
          href="/produtos"
          variante="contorno"
          className="group min-h-11 gap-2 rounded-full px-5 text-[15px] font-medium"
        >
          Ver todos
          <IconeSeta />
        </Button>
      </div>

      <div className="mb-9 flex flex-col gap-3 px-5 md:hidden">
        <Revelar>
          <h2 className="m-0 font-titulo text-[34px] leading-[1.08] font-normal tracking-[-0.02em] text-salvia">
            Os mais pedidos
          </h2>
        </Revelar>

        <div className="flex justify-center gap-1">
          {FILTROS.map((item) => {
            const ativo = item.valor === filtro;
            return (
              <button
                key={item.valor}
                type="button"
                aria-pressed={ativo}
                onClick={() => selecionar(item.valor)}
                className={`min-h-11 rounded-full px-4.5 text-[15px] font-medium transition-colors duration-200 ease-out ${
                  ativo
                    ? "bg-salvia text-creme"
                    : "bg-transparent text-salvia hover:bg-salvia-clara"
                }`}
              >
                {item.rotulo}
              </button>
            );
          })}
        </div>

        <Button
          href="/produtos"
          variante="contorno"
          className="group min-h-12 w-full justify-center gap-2 rounded-full px-5 text-[15px] font-medium"
        >
          Ver todos
          <IconeSeta />
        </Button>
      </div>

      <div className={classeTransicao}>
        {filtro === "todos" ? (
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-4xl border border-borda bg-borda lg:grid-cols-4">
            <Revelar className="col-span-2 row-span-2" atraso={0}>
              <div className="group flex h-full flex-col gap-5 bg-white p-8">
                <div className="relative min-h-90 flex-1 overflow-hidden rounded-3xl">
                  <Foto
                    nome={destaque.imagem}
                    alt={destaque.nome}
                    proporcao="4 / 3"
                    corFundo="bg-salvia-clara"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="h-full w-full"
                    classNameImagem="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-terracota px-3 py-1 text-[13px] font-medium text-foreground">
                    Mais pedido
                  </span>
                </div>
                <div>
                  <h3 className="m-0 font-titulo text-3xl font-medium transition-colors duration-200 ease-out group-hover:text-terracota-texto">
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
                  <span className="text-texto-secundario">
                    {destaque.tamanho}
                  </span>
                </div>
              </div>
            </Revelar>

            {secundarios.map((produto, indice) => (
              <Revelar key={produto.id} atraso={Math.min(indice, 2) * 60}>
                <div className="group flex h-full min-h-75 flex-col gap-3 bg-white p-5">
                  <Foto
                    nome={produto.imagem}
                    alt={produto.nome}
                    proporcao="4 / 3"
                    corFundo="bg-areia"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="min-h-35 flex-1 rounded-2xl"
                    classNameImagem="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div>
                    <div className="font-titulo text-lg font-medium transition-colors duration-200 ease-out group-hover:text-terracota-texto">
                      {produto.nome}
                    </div>
                    <div className="text-sm text-texto-secundario">
                      {produto.descricaoCurta}
                    </div>
                  </div>
                  <div className="flex justify-between text-[15px]">
                    <span className="font-medium">
                      {formatarPreco(produto.preco)}
                    </span>
                    <span className="text-texto-secundario">
                      {produto.tamanho}
                    </span>
                  </div>
                </div>
              </Revelar>
            ))}

            <Revelar atraso={120} className="col-span-2 md:col-span-1">
              <div className="flex h-24 items-center justify-center bg-salvia p-5 md:h-full md:min-h-75">
                <Button
                  href="/produtos"
                  variante="claro"
                  className="group min-h-12 gap-2 rounded-full px-8 font-medium whitespace-nowrap md:px-7"
                >
                  Ver mais
                  <IconeSeta />
                </Button>
              </div>
            </Revelar>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {produtosFiltrados.map((produto) => (
              <div
                key={produto.id}
                className="group flex flex-col gap-3 rounded-3xl border border-borda bg-white p-5"
              >
                <Foto
                  nome={produto.imagem}
                  alt={produto.nome}
                  proporcao="4 / 3"
                  corFundo="bg-areia"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="min-h-35 rounded-2xl"
                  classNameImagem="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div>
                  <div className="font-titulo text-lg font-medium transition-colors duration-200 ease-out group-hover:text-terracota-texto">
                    {produto.nome}
                  </div>
                  <div className="text-sm text-texto-secundario">
                    {produto.descricaoCurta}
                  </div>
                </div>
                <div className="flex justify-between text-[15px]">
                  <span className="font-medium">
                    {formatarPreco(produto.preco)}
                  </span>
                  <span className="text-texto-secundario">
                    {produto.tamanho}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
