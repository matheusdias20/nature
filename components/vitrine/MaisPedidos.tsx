"use client";

import { useState } from "react";
import Link from "next/link";
import Foto from "@/components/Foto";
import Revelar from "@/components/Revelar";
import { filtrarPorCategoria, produtosVitrine } from "@/lib/vitrine";
import {
  BOTAO_CREME,
  CAMADA_CONTORNO,
  CURVA_SUAVE,
  FOCO_BOTAO,
  SETA_BOTAO,
  TEXTO_CONTORNO,
} from "@/lib/estilos";

type Filtro = "todos" | "rosto" | "corpo";

const FILTROS: { valor: Filtro; rotulo: string }[] = [
  { valor: "todos", rotulo: "Todos" },
  { valor: "rosto", rotulo: "Rosto" },
  { valor: "corpo", rotulo: "Corpo" },
];

function formatarPreco(preco: number): string {
  return preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function IconeSeta({ className = "" }: { className?: string }) {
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
      className={className}
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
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
      ? `opacity-0 transition-opacity duration-150 ${CURVA_SUAVE}`
      : fase === "entrando"
        ? `translate-y-3 opacity-0 transition-[opacity,transform] duration-300 ${CURVA_SUAVE}`
        : `translate-y-0 opacity-100 transition-[opacity,transform] duration-300 ${CURVA_SUAVE}`;

  return (
    <section id="produtos" className="mx-auto max-w-330 px-5 pt-16 sm:pt-22">
      <div className="mb-9 flex flex-wrap items-center justify-between gap-5 px-5">
        <div className="flex gap-2">
          {FILTROS.map((item) => {
            const ativo = item.valor === filtro;
            return (
              <button
                key={item.valor}
                type="button"
                aria-pressed={ativo}
                onClick={() => selecionar(item.valor)}
                className={`min-h-11 rounded-full px-5 text-[15px] font-medium transition-[background-color,color] duration-[250ms] ${CURVA_SUAVE} ${FOCO_BOTAO} ${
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

        <Link
          href="/produtos"
          className={`group relative inline-flex min-h-11 items-center overflow-hidden rounded-full border-[1.5px] border-salvia px-5 text-[15px] font-medium no-underline ${FOCO_BOTAO}`}
        >
          <span aria-hidden="true" className={CAMADA_CONTORNO} />
          <span className={`${TEXTO_CONTORNO} gap-2`}>
            Ver todos
            <IconeSeta className={SETA_BOTAO} />
          </span>
        </Link>
      </div>

      <div className={classeTransicao}>
        {filtro === "todos" ? (
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-4xl border border-borda bg-borda sm:grid-cols-2 lg:grid-cols-4">
            <Revelar className="sm:col-span-2 sm:row-span-2" atraso={0}>
              <div className="group flex h-full flex-col gap-5 bg-white p-8 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md">
                <div className="relative min-h-90 flex-1 overflow-hidden rounded-3xl">
                  <Foto
                    nome={destaque.imagem}
                    alt={destaque.nome}
                    proporcao="4 / 3"
                    corFundo="bg-salvia-clara"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="h-full w-full"
                    classNameImagem="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-terracota px-3 py-1 text-[13px] font-medium text-foreground">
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
                  <span className="text-texto-secundario">
                    {destaque.tamanho}
                  </span>
                </div>
              </div>
            </Revelar>

            {secundarios.map((produto, indice) => (
              <Revelar key={produto.id} atraso={(indice + 1) * 80}>
                <div className="group flex h-full min-h-75 flex-col gap-3 bg-white p-5 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md">
                  <Foto
                    nome={produto.imagem}
                    alt={produto.nome}
                    proporcao="4 / 3"
                    corFundo="bg-areia"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="min-h-35 flex-1 rounded-2xl"
                    classNameImagem="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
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

            <Revelar atraso={320}>
              <div className="flex h-full min-h-75 items-center justify-center bg-salvia p-5">
                <Link
                  href="/produtos"
                  className={`group inline-flex min-h-12 items-center gap-2 rounded-full bg-creme px-7 font-medium text-salvia no-underline ${BOTAO_CREME}`}
                >
                  Ver mais
                  <IconeSeta className={SETA_BOTAO} />
                </Link>
              </div>
            </Revelar>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {produtosFiltrados.map((produto) => (
              <div
                key={produto.id}
                className="group flex flex-col gap-3 rounded-3xl border border-borda bg-white p-5 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md"
              >
                <Foto
                  nome={produto.imagem}
                  alt={produto.nome}
                  proporcao="4 / 3"
                  corFundo="bg-areia"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="min-h-35 rounded-2xl"
                  classNameImagem="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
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
