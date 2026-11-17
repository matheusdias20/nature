import type { Metadata } from "next";
import DocumentoLegal from "@/components/DocumentoLegal";
import Rodape from "@/components/vitrine/Rodape";
import { privacidadeLegal } from "@/lib/legal";

export const metadata: Metadata = {
  title: `${privacidadeLegal.titulo} | Naturê`,
  description: privacidadeLegal.subtitulo,
};

export default function Privacidade() {
  return (
    <div className="flex-1 bg-creme pb-5">
      <DocumentoLegal dados={privacidadeLegal} />

      <div className="pt-16 sm:pt-22">
        <Rodape />
      </div>
    </div>
  );
}
