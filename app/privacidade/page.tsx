import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";

export const metadata: Metadata = {
  title: "Privacidade | Naturê",
  description: "Aviso de privacidade da Naturê",
};

export default function Privacidade() {
  return (
    <main className="mx-auto max-w-[720px] px-5 py-16">
      <Link href="/" aria-label="Naturê, início" className="inline-flex">
        <Logo variante="escuro" largura={130} className="w-[130px]" />
      </Link>

      <h1 className="mt-10 font-titulo text-4xl font-normal tracking-[-0.02em] text-salvia">
        Aviso de privacidade
      </h1>

      <div className="mt-8 flex flex-col gap-6 text-[17px] leading-relaxed text-[#1F2A24]">
        <section>
          <h2 className="font-titulo text-2xl font-medium text-salvia">
            Quais dados coletamos
          </h2>
          <p className="mt-2 text-[#3F4A44]">
            Coletamos apenas o seu nome e o seu número de WhatsApp, informados
            por você no formulário de contato da página pública.
          </p>
        </section>

        <section>
          <h2 className="font-titulo text-2xl font-medium text-salvia">
            Para que usamos esses dados
          </h2>
          <p className="mt-2 text-[#3F4A44]">
            Usamos seu nome e WhatsApp somente para que a Rose entre em
            contato com você sobre atendimento e, caso você já seja cliente,
            para avisar na hora certa de repor os produtos.
          </p>
        </section>

        <section>
          <h2 className="font-titulo text-2xl font-medium text-salvia">
            Compartilhamento
          </h2>
          <p className="mt-2 text-[#3F4A44]">
            Não compartilhamos, vendemos ou cedemos seus dados a terceiros.
          </p>
        </section>

        <section>
          <h2 className="font-titulo text-2xl font-medium text-salvia">
            Como pedir a exclusão dos seus dados
          </h2>
          <p className="mt-2 text-[#3F4A44]">
            Para pedir a exclusão dos seus dados, fale diretamente com a Rose
            pelo WhatsApp informando seu nome e solicitando a remoção do
            cadastro.
          </p>
        </section>
      </div>

      <p className="mt-10 text-sm text-texto-secundario">
        Versão 1.0, 12/11/2026
      </p>
    </main>
  );
}
