import Link from "next/link";
import Logo from "@/components/Logo";

export default function Rodape() {
  return (
    <footer className="mx-auto max-w-[1320px] px-5 pb-7 pt-16 sm:px-10 sm:pt-[72px]">
      <div className="flex flex-wrap justify-between gap-12">
        <div className="flex max-w-[340px] flex-1 basis-[280px] flex-col gap-3.5">
          <Logo variante="escuro" largura={130} className="w-[130px]" />
          <p className="m-0 text-[15px] text-texto-secundario">
            Cosméticos de origem natural, com atendimento pessoal e aviso na
            hora de repor.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 text-[15px]">
          <span className="font-medium">Navegação</span>
          <a href="#produtos" className="text-texto-secundario no-underline">
            Produtos
          </a>
          <a href="#solucao" className="text-texto-secundario no-underline">
            Sua consultora
          </a>
          <a href="#dicas" className="text-texto-secundario no-underline">
            Dicas
          </a>
        </div>

        <div className="flex flex-col gap-2.5 text-[15px]">
          <span className="font-medium">Atendimento</span>
          <a href="#contato" className="text-texto-secundario no-underline">
            WhatsApp
          </a>
          <a href="#" className="text-texto-secundario no-underline">
            Instagram
          </a>
        </div>

        <div className="flex flex-col gap-2.5 text-[15px]">
          <span className="font-medium">Legal</span>
          <Link href="/privacidade" className="text-texto-secundario no-underline">
            Política de privacidade
          </Link>
          <a href="#" className="text-texto-secundario no-underline">
            Termos de uso
          </a>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center gap-2 border-t border-borda py-6 text-center text-[13px] text-[#4A5650] sm:flex-row sm:justify-between sm:text-left">
        <p className="m-0">© 2026 Naturê. Todos os direitos reservados.</p>
        <p className="m-0">Imagens ilustrativas geradas por IA.</p>
      </div>
    </footer>
  );
}
