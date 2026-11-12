import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

type FotoProps = {
  nome: string;
  alt: string;
  proporcao?: string;
  className?: string;
  corFundo?: string;
};

function imagemExiste(nome: string): boolean {
  const caminho = path.join(process.cwd(), "public", "img", nome);
  return fs.existsSync(caminho);
}

export default function Foto({
  nome,
  alt,
  proporcao = "4 / 3",
  className = "",
  corFundo = "bg-areia",
}: FotoProps) {
  const existe = imagemExiste(nome);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: proporcao }}
    >
      {existe ? (
        <Image
          src={`/img/${nome}`}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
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
