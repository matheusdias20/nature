"use client";

import { useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import manifesto from "@/lib/imagens-manifesto.json";

type FotoProps = {
  nome: string;
  alt: string;
  proporcao?: string;
  className?: string;
  corFundo?: string;
  sizes?: string;
  reserva?: ReactNode;
  classNameImagem?: string;
  prioridade?: boolean;
};

const EXTENSOES_ACEITAS = ["png", "jpg", "jpeg", "webp"];
const MANIFESTO: Record<string, string> = manifesto;

function extensoesParaTentar(base: string): string[] {
  const extensaoConhecida = MANIFESTO[base];
  if (!extensaoConhecida) return EXTENSOES_ACEITAS;
  return [
    extensaoConhecida,
    ...EXTENSOES_ACEITAS.filter((extensao) => extensao !== extensaoConhecida),
  ];
}

export default function Foto({
  nome,
  alt,
  proporcao = "4 / 3",
  className = "",
  corFundo = "bg-areia",
  sizes = "100vw",
  reserva,
  classNameImagem = "",
  prioridade = false,
}: FotoProps) {
  const base = nome.replace(/\.[^.]+$/, "");
  const extensoes = useMemo(() => extensoesParaTentar(base), [base]);
  const [indiceExtensao, setIndiceExtensao] = useState(0);
  const esgotado = indiceExtensao >= extensoes.length;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: proporcao }}
    >
      {!esgotado ? (
        <Image
          key={extensoes[indiceExtensao]}
          src={`/img/${base}.${extensoes[indiceExtensao]}`}
          alt={alt}
          fill
          sizes={sizes}
          priority={prioridade}
          className={`object-cover ${classNameImagem}`}
          onError={() => setIndiceExtensao((indice) => indice + 1)}
        />
      ) : reserva ? (
        <div
          role="img"
          aria-label={alt}
          className={`flex h-full w-full items-center justify-center ${corFundo}`}
        >
          {reserva}
        </div>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`flex h-full w-full items-center justify-center overflow-hidden p-2 text-center text-[11px] leading-tight break-all ${corFundo}`}
        >
          <span aria-hidden="true">{nome}</span>
        </div>
      )}
    </div>
  );
}
