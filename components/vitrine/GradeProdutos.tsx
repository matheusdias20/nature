"use client";

import { useState } from "react";
import Foto from "@/components/Foto";
import { filtrarPorCategoria } from "@/lib/vitrine";
import { linkWhatsapp, mensagemProduto } from "@/lib/whatsapp";
import { BOTAO_ESCURO, CURVA_SUAVE, FOCO_BOTAO } from "@/lib/estilos";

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

export default function GradeProdutos() {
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
      ? `opacity-0 transition-opacity duration-150 ${CURVA_SUAVE}`
      : fase === "entrando"
        ? `translate-y-3 opacity-0 transition-[opacity,transform] duration-300 ${CURVA_SUAVE}`
        : `translate-y-0 opacity-100 transition-[opacity,transform] duration-300 ${CURVA_SUAVE}`;

  return (
    <div>
      <div className="mb-9 flex gap-2 px-5">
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

      <div className={classeTransicao}>
        <div className="grid grid-cols-1 gap-5 px-5 sm:grid-cols-2 lg:grid-cols-3">
          {produtos.map((produto) => (
            <div
              key={produto.id}
              className="group flex flex-col gap-3 rounded-3xl border border-borda bg-white p-5 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md"
            >
              <Foto
                nome={produto.imagem}
                alt={produto.nome}
                proporcao="4 / 3"
                corFundo="bg-areia"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
                <span className="text-texto-secundario">{produto.tamanho}</span>
              </div>
              <a
                href={linkWhatsapp(mensagemProduto(produto.nome))}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-2 inline-flex min-h-11 items-center justify-center rounded-full bg-salvia px-5 text-[15px] font-medium text-creme no-underline ${BOTAO_ESCURO}`}
              >
                Pedir pela Rose
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
