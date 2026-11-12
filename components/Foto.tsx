"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";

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
  const [indiceExtensao, setIndiceExtensao] = useState(0);
  const esgotado = indiceExtensao >= EXTENSOES_ACEITAS.length;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: proporcao }}
    >
      {!esgotado ? (
        <Image
          key={EXTENSOES_ACEITAS[indiceExtensao]}
          src={`/img/${base}.${EXTENSOES_ACEITAS[indiceExtensao]}`}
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
