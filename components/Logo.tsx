import Image from "next/image";

type VarianteLogo = "escuro" | "claro";

type LogoProps = {
  variante?: VarianteLogo;
  largura?: number;
  className?: string;
};

const LOGO_POR_VARIANTE: Record<VarianteLogo, { src: string; alt: string }> = {
  escuro: { src: "/logo/logo-nature-verde.svg", alt: "Logo Naturê verde" },
  claro: { src: "/logo/logo-nature-creme.svg", alt: "Logo Naturê creme" },
};

const RAZAO_LARGURA_ALTURA = 6744 / 2020;

export default function Logo({
  variante = "escuro",
  largura = 120,
  className = "",
}: LogoProps) {
  const { src, alt } = LOGO_POR_VARIANTE[variante];
  const altura = Math.round(largura / RAZAO_LARGURA_ALTURA);

  return (
    <Image
      src={src}
      alt={alt}
      width={largura}
      height={altura}
      className={`h-auto ${className}`}
      priority
    />
  );
}
