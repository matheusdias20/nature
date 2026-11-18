import Link from "next/link";
import Logo from "@/components/Logo";
import { linkWhatsapp, MENSAGEM_WHATSAPP_RODAPE } from "@/lib/whatsapp";

export default function Rodape() {
  return (
    <footer className="mx-auto max-w-330 px-5 pb-7 pt-16 sm:px-10 sm:pt-18">
      <div className="flex flex-wrap justify-between gap-12">
        <div className="flex max-w-85 flex-1 basis-70 flex-col gap-3.5">
          <Logo variante="escuro" largura={132} className="w-33" />
          <p className="m-0 text-[15px] text-texto-secundario">
            Cosméticos de origem natural, com atendimento pessoal e aviso na
            hora de repor.
          </p>
        </div>

        <div className="grid w-full grid-cols-2 gap-6 md:contents md:w-auto">
        <div className="flex flex-col gap-2.5 text-[15px]">
          <span className="font-medium">Navegação</span>
          <Link
            href="/#produtos"
            className="text-texto-secundario no-underline hover:text-terracota-texto"
          >
            Produtos
          </Link>
          <Link
            href="/#solucao"
            className="text-texto-secundario no-underline hover:text-terracota-texto"
          >
            Sua consultora
          </Link>
          <Link
            href="/#dicas"
            className="text-texto-secundario no-underline hover:text-terracota-texto"
          >
            Dicas
          </Link>
        </div>

        <div className="flex flex-col gap-2.5 text-[15px]">
          <span className="font-medium">Atendimento</span>
          <a
            href={linkWhatsapp(MENSAGEM_WHATSAPP_RODAPE)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-texto-secundario no-underline hover:text-terracota-texto"
          >
            WhatsApp
          </a>
          <a
            href="#"
            className="text-texto-secundario no-underline hover:text-terracota-texto"
          >
            Instagram
          </a>
          <Link
            href="/login"
            className="text-texto-secundario no-underline hover:text-terracota-texto"
          >
            Área da consultora
          </Link>
        </div>

        <div className="flex flex-col gap-2.5 text-[15px]">
          <span className="font-medium">Legal</span>
          <Link
            href="/privacidade"
            className="text-texto-secundario no-underline hover:text-terracota-texto"
          >
            Política de privacidade
          </Link>
          <Link
            href="/termos"
            className="text-texto-secundario no-underline hover:text-terracota-texto"
          >
            Termos de uso
          </Link>
        </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center gap-2 border-t border-borda py-6 text-center text-[13px] text-texto-secundario sm:flex-row sm:justify-between sm:text-left">
        <p className="m-0">© 2026 Naturê. Todos os direitos reservados.</p>
        <p className="m-0">Imagens e depoimentos ilustrativos, gerados por IA.</p>
      </div>
    </footer>
  );
}
