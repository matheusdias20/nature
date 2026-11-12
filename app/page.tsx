import Foto from "@/components/Foto";
import Nav from "@/components/vitrine/Nav";
import Hero from "@/components/vitrine/Hero";
import Ingredientes from "@/components/vitrine/Ingredientes";
import MaisPedidos from "@/components/vitrine/MaisPedidos";
import ProblemaSolucao from "@/components/vitrine/ProblemaSolucao";
import CardIngredientes from "@/components/vitrine/CardIngredientes";
import Dicas from "@/components/vitrine/Dicas";
import Depoimentos from "@/components/vitrine/Depoimentos";
import FormularioContato from "@/components/vitrine/FormularioContato";
import Rodape from "@/components/vitrine/Rodape";

export default function Home() {
  return (
    <div className="flex-1 bg-creme pb-5">
      <section className="mx-auto max-w-330 px-5 pt-5">
        <div className="flex flex-col gap-10 overflow-hidden rounded-[44px] bg-salvia-clara p-7 sm:p-10">
          <Nav />
          <Hero />
        </div>
      </section>

      <Ingredientes />
      <MaisPedidos />
      <ProblemaSolucao />
      <CardIngredientes />
      <Dicas />
      <Depoimentos />
      <FormularioContato
        fotoRose={
          <Foto
            nome="rose-retrato.png"
            alt="Retrato da Rose, consultora Naturê"
            proporcao="1 / 1"
            corFundo="bg-salvia-clara"
            sizes="72px"
            reserva={
              <span className="font-titulo text-2xl text-salvia">R</span>
            }
            className="h-full w-full"
          />
        }
      />
      <Rodape />
    </div>
  );
}
