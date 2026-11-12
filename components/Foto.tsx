import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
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
};

const EXTENSOES_ACEITAS = ["jpg", "jpeg", "png", "webp"];

function resolverArquivo(nome: string): string | null {
  const pastaImg = path.join(process.cwd(), "public", "img");
  const base = nome.replace(/\.[^.]+$/, "");

  for (const extensao of EXTENSOES_ACEITAS) {
    const candidato = `${base}.${extensao}`;
    if (fs.existsSync(path.join(pastaImg, candidato))) {
      return candidato;
    }
  }

  return null;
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
}: FotoProps) {
  const arquivoResolvido = resolverArquivo(nome);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: proporcao }}
    >
      {arquivoResolvido ? (
        <Image
          src={`/img/${arquivoResolvido}`}
          alt={alt}
          fill
          sizes={sizes}
          className={`object-cover ${classNameImagem}`}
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
