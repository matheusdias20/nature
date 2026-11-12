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
      <section className="mx-auto max-w-330 px-5 pt-5">
        <div className="rounded-[44px] bg-salvia-clara p-7 sm:p-10">
          <Nav />
        </div>
      </section>

      <section className="mx-auto max-w-330 px-5 pt-16 sm:pt-22">
        <h1 className="mb-9 px-5 font-titulo text-4xl font-normal tracking-[-0.02em] text-salvia sm:text-[56px]">
          Todos os produtos
        </h1>

        <GradeProdutos />
      </section>

      <div className="pt-16 sm:pt-22">
        <Rodape />
      </div>
    </div>
  );
}
