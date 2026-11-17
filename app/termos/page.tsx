import type { Metadata } from "next";
import DocumentoLegal from "@/components/DocumentoLegal";
import Rodape from "@/components/vitrine/Rodape";
import { termosLegal } from "@/lib/legal";

export const metadata: Metadata = {
  title: `${termosLegal.titulo} | Naturê`,
  description: termosLegal.subtitulo,
};

export default function Termos() {
  return (
    <div className="flex-1 bg-creme pb-5">
      <DocumentoLegal dados={termosLegal} />

      <div className="pt-16 sm:pt-22">
        <Rodape />
      </div>
    </div>
  );
}
