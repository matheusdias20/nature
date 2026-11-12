import type { Metadata } from "next";
import Nav from "@/components/vitrine/Nav";
import GradeProdutos from "@/components/vitrine/GradeProdutos";
import Rodape from "@/components/vitrine/Rodape";

export const metadata: Metadata = {
  title: "Todos os produtos | Naturê",
  description: "Conheça todos os cosméticos naturais da Naturê.",
};

export default function Produtos() {
  return (
    <div className="flex-1 bg-creme pb-5">
      <GradeProdutos>
        <Nav />
      </GradeProdutos>

      <div className="pt-16 sm:pt-22">
        <Rodape />
      </div>
    </div>
  );
}
