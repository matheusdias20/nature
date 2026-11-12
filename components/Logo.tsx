import Image from "next/image";

type VarianteLogo = "escuro" | "claro";

type LogoProps = {
  variante?: VarianteLogo;
  tamanho?: number;
  className?: string;
};

const LOGO_POR_VARIANTE: Record<VarianteLogo, { src: string; alt: string }> = {
  escuro: { src: "/logo/logo-nature-verde.svg", alt: "Logo Naturê verde" },
  claro: { src: "/logo/logo-nature-creme.svg", alt: "Logo Naturê creme" },
};

export default function Logo({
  variante = "escuro",
  tamanho = 120,
  className,
}: LogoProps) {
  const { src, alt } = LOGO_POR_VARIANTE[variante];

  return (
    <Image
      src={src}
      alt={alt}
      width={tamanho}
      height={tamanho}
      className={className}
      priority
    />
  );
}
