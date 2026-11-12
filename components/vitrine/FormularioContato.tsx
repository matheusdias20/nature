"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Revelar from "@/components/Revelar";
import { cadastrarLeadSite } from "@/lib/acoes";

type Erros = {
  nome?: string;
  whatsapp?: string;
  consentimento?: string;
};

function formatarWhatsapp(valor: string): string {
  const digitos = valor.replace(/\D/g, "").slice(0, 11);

  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 6) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
  }
  if (digitos.length <= 10) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
  }
  return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
}

function contarDigitos(valor: string): number {
  return valor.replace(/\D/g, "").length;
}

export default function FormularioContato() {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [consentimento, setConsentimento] = useState(false);
  const [erros, setErros] = useState<Erros>({});
  const [carregando, setCarregando] = useState(false);
  const [sucesso, setSucesso] = useState(false);
  const [erroEnvio, setErroEnvio] = useState("");
  const campoNomeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function focarCampoNomeSeContato() {
      if (window.location.hash === "#contato") {
        requestAnimationFrame(() => campoNomeRef.current?.focus());
      }
    }

    focarCampoNomeSeContato();
    window.addEventListener("hashchange", focarCampoNomeSeContato);
    return () =>
      window.removeEventListener("hashchange", focarCampoNomeSeContato);
  }, []);

  function validar(): Erros {
    const novosErros: Erros = {};

    if (!nome.trim()) {
      novosErros.nome = "Informe o seu nome";
    }

    const quantidadeDigitos = contarDigitos(whatsapp);
    if (quantidadeDigitos !== 10 && quantidadeDigitos !== 11) {
      novosErros.whatsapp = "Informe um WhatsApp válido, com DDD";
    }

    if (!consentimento) {
      novosErros.consentimento = "É necessário aceitar o contato para continuar";
    }

    return novosErros;
  }

  async function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setSucesso(false);
    setErroEnvio("");

    const novosErros = validar();
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      return;
    }

    setCarregando(true);
    try {
      await cadastrarLeadSite({ nome: nome.trim(), whatsapp });
      setSucesso(true);
      setNome("");
      setWhatsapp("");
      setConsentimento(false);
    } catch {
      setErroEnvio("Não foi possível enviar seu contato agora. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section
      id="contato"
      className="mx-auto max-w-330 px-5 pt-16 sm:pt-22"
    >
      <div className="flex flex-wrap items-center gap-12 rounded-[44px] bg-areia p-8 sm:p-14">
        <Revelar atraso={0} className="flex flex-1 basis-95 flex-col gap-4.5">
          <span className="self-start rounded-full border border-foreground px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] uppercase">
            Atendimento pessoal
          </span>
          <h2 className="m-0 font-titulo text-4xl leading-[1.05] font-normal tracking-[-0.02em] text-salvia sm:text-[56px]">
            Quer ser atendida pela Rose?
          </h2>
          <p className="m-0 max-w-110 text-[#3F4A44]">
            Deixe seu nome e seu WhatsApp. Ela entra em contato para indicar
            os produtos ideais para a sua pele.
          </p>
        </Revelar>

        <Revelar atraso={150} className="flex-1 basis-110">
        <form
          onSubmit={aoEnviar}
          noValidate
          className="flex h-full flex-col gap-4.5 rounded-[28px] bg-white p-8"
        >
          <label className="flex flex-col gap-1.5 text-[15px] font-medium">
            Nome
            <input
              ref={campoNomeRef}
              type="text"
              value={nome}
              onChange={(evento) => setNome(evento.target.value)}
              placeholder="Como você se chama"
              aria-invalid={Boolean(erros.nome)}
              aria-describedby={erros.nome ? "erro-nome" : undefined}
              className="h-12.5 rounded-2xl border-[1.5px] border-[#CDBFAA] bg-creme px-4 text-base transition-[border-color,box-shadow] duration-200 ease-out focus:border-salvia focus:shadow-sm"
            />
            {erros.nome && (
              <span id="erro-nome" className="text-sm text-terracota-texto">
                {erros.nome}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-1.5 text-[15px] font-medium">
            WhatsApp
            <input
              type="tel"
              value={whatsapp}
              onChange={(evento) => setWhatsapp(formatarWhatsapp(evento.target.value))}
              placeholder="(13) 90000-0000"
              aria-invalid={Boolean(erros.whatsapp)}
              aria-describedby={erros.whatsapp ? "erro-whatsapp" : undefined}
              className="h-12.5 rounded-2xl border-[1.5px] border-[#CDBFAA] bg-creme px-4 text-base transition-[border-color,box-shadow] duration-200 ease-out focus:border-salvia focus:shadow-sm"
            />
            {erros.whatsapp && (
              <span id="erro-whatsapp" className="text-sm text-terracota-texto">
                {erros.whatsapp}
              </span>
            )}
          </label>

          <label className="flex items-start gap-2.5 text-sm text-texto-secundario">
            <input
              type="checkbox"
              checked={consentimento}
              onChange={(evento) => setConsentimento(evento.target.checked)}
              aria-invalid={Boolean(erros.consentimento)}
              aria-describedby={erros.consentimento ? "erro-consentimento" : undefined}
              className="mt-0.5 h-5 w-5 shrink-0"
            />
            <span>
              Aceito ser contatada pela consultora sobre os produtos da
              Naturê. Usamos seu contato somente para esse atendimento.
              Veja nossa{" "}
              <Link href="/privacidade" className="underline">
                política de privacidade
              </Link>
              .
            </span>
          </label>
          {erros.consentimento && (
            <span id="erro-consentimento" className="text-sm text-terracota-texto">
              {erros.consentimento}
            </span>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="min-h-13 rounded-full bg-salvia text-lg font-medium text-creme transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-none disabled:opacity-60"
          >
            {carregando ? "Enviando..." : "Quero ser atendida"}
          </button>

          {sucesso && (
            <p role="status" className="m-0 text-sm font-medium text-salvia">
              Recebemos seu contato. A Rose fala com você em breve.
            </p>
          )}
          {erroEnvio && (
            <p role="alert" className="m-0 text-sm font-medium text-terracota-texto">
              {erroEnvio}
            </p>
          )}
        </form>
        </Revelar>
      </div>
    </section>
  );
}
