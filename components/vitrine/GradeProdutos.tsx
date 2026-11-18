"use client";

import { useState, type ReactNode } from "react";
import Foto from "@/components/Foto";
import Button from "@/components/Button";
import IconeSeta from "@/components/IconeSeta";
import { filtrarPorCategoria, type CategoriaProduto } from "@/lib/vitrine";
import { linkWhatsapp, mensagemProduto } from "@/lib/whatsapp";

type Filtro = "todos" | CategoriaProduto;

const FILTROS: { valor: Filtro; rotulo: string }[] = [
  { valor: "todos", rotulo: "Todos" },
  { valor: "rosto", rotulo: "Rosto" },
  { valor: "corpo", rotulo: "Corpo" },
];

const ROTULO_CATEGORIA: Record<CategoriaProduto, string> = {
  rosto: "Rosto",
  corpo: "Corpo",
};

function formatarPreco(preco: number): string {
  const [parteInteira, parteDecimal] = preco.toFixed(2).split(".");
  const milhares = parteInteira.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `R$ ${milhares},${parteDecimal}`;
}

export default function GradeProdutos({ children }: { children?: ReactNode }) {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [fase, setFase] = useState<"estavel" | "saindo" | "entrando">(
    "estavel",
  );

  const produtos = filtrarPorCategoria(filtro);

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
    <>
      <section className="mx-auto max-w-330 px-5 pt-5">
        <div className="flex flex-col gap-14 rounded-[44px] bg-salvia-clara px-7 pt-7 pb-10 sm:px-10 sm:pt-10 sm:pb-14">
          {children}

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex max-w-190 flex-col gap-4">
              <span className="self-start rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
                Produtos
              </span>
              <h1 className="m-0 font-titulo text-[46px] leading-none font-normal tracking-tight text-salvia md:text-7xl">
                Todos os produtos
              </h1>
              <p className="m-0 text-lg text-texto-secundario">
                Cosméticos de origem natural, feitos para o dia a dia.
              </p>
            </div>

            <div className="flex w-full gap-2 rounded-full bg-creme p-1 md:w-auto">
              {FILTROS.map((item) => {
                const ativo = item.valor === filtro;
                return (
                  <button
                    key={item.valor}
                    type="button"
                    aria-pressed={ativo}
                    onClick={() => selecionar(item.valor)}
                    className={`min-h-11 flex-1 rounded-full px-5 text-[15px] font-medium transition-colors duration-200 ease-out md:flex-none ${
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
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-330 px-5 pt-16 sm:pt-22">
        <div className={classeTransicao}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {produtos.map((produto) => (
              <div
                key={produto.id}
                className="flex flex-col gap-4 rounded-4xl border border-borda bg-white p-5"
              >
                <div className="relative h-57.5 overflow-hidden rounded-3xl md:h-70">
                  <span className="absolute top-3.5 left-3.5 z-10 rounded-full bg-creme px-3 py-1 text-xs font-medium tracking-[0.06em] text-salvia uppercase">
                    {produto.categoria ? ROTULO_CATEGORIA[produto.categoria] : ""}
                  </span>
                  <Foto
                    nome={produto.imagem}
                    alt={produto.nome}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full"
                  />
                </div>
                <div>
                  <h3 className="m-0 font-titulo text-2xl leading-[1.2] font-medium">
                    {produto.nome}
                  </h3>
                  <p className="mt-1 mb-0 text-[15px] text-texto-secundario">
                    {produto.descricaoCurta}
                  </p>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="font-titulo text-[26px] text-salvia">
                    {formatarPreco(produto.preco)}
                  </span>
                  <span className="text-[15px] text-texto-secundario">
                    {produto.tamanho}
                  </span>
                </div>
                <Button
                  variante="contorno"
                  href={linkWhatsapp(mensagemProduto(produto.nome))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-h-12 justify-center gap-2 rounded-full text-[15px] font-medium"
                >
                  Pedir pela Rose
                  <IconeSeta />
                </Button>
              </div>
            ))}

            <div className="flex min-h-105 flex-col justify-between gap-6 rounded-4xl bg-salvia p-8 text-creme">
              <h3 className="m-0 font-titulo text-[34px] leading-[1.1] font-normal">
                Não sabe qual escolher?
              </h3>
              <p className="m-0 text-base text-salvia-clara">
                A Rose indica os produtos ideais para a sua pele e avisa na
                hora de repor.
              </p>
              <Button
                variante="claro"
                href="/#contato"
                className="group min-h-12 gap-2 self-start rounded-full px-7 font-medium"
              >
                Falar com a Rose
                <IconeSeta />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
