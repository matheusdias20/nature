"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Revelar from "@/components/Revelar";
import Button from "@/components/Button";
import { cadastrarLeadSite } from "@/lib/acoes";

type Erros = {
  nome?: string;
  whatsapp?: string;
  observacoes?: string;
  consentimento?: string;
};

const DURACAO_BLOQUEIO_MS = 30_000;
const CHAVE_BLOQUEIO = "contato-bloqueado-ate";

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
  const [observacoes, setObservacoes] = useState("");
  const [consentimento, setConsentimento] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [erros, setErros] = useState<Erros>({});
  const [carregando, setCarregando] = useState(false);
  const [sucesso, setSucesso] = useState(false);
  const [erroEnvio, setErroEnvio] = useState("");
  const [bloqueado, setBloqueado] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      const ate = Number(window.localStorage.getItem(CHAVE_BLOQUEIO) ?? 0);
      return ate > Date.now();
    } catch {
      return false;
    }
  });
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

  useEffect(() => {
    if (!bloqueado) return;

    let restante = 0;
    try {
      const ate = Number(window.localStorage.getItem(CHAVE_BLOQUEIO) ?? 0);
      restante = Math.max(ate - Date.now(), 0);
    } catch {
      // armazenamento indisponível: libera no fim da duração padrão
      restante = DURACAO_BLOQUEIO_MS;
    }

    const temporizador = setTimeout(() => setBloqueado(false), restante);
    return () => clearTimeout(temporizador);
  }, [bloqueado]);

  function validar(): Erros {
    const novosErros: Erros = {};
    const tamanhoNome = nome.trim().length;

    if (tamanhoNome < 2 || tamanhoNome > 100) {
      novosErros.nome = "Informe um nome de 2 a 100 caracteres";
    }

    const quantidadeDigitos = contarDigitos(whatsapp);
    if (quantidadeDigitos !== 10 && quantidadeDigitos !== 11) {
      novosErros.whatsapp = "Informe um WhatsApp válido, com DDD";
    }

    if (observacoes.length > 500) {
      novosErros.observacoes = "As observações podem ter até 500 caracteres";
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

    if (bloqueado) {
      return;
    }

    if (honeypot) {
      setSucesso(true);
      setNome("");
      setWhatsapp("");
      setObservacoes("");
      setConsentimento(false);
      return;
    }

    const novosErros = validar();
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      return;
    }

    setCarregando(true);
    try {
      await cadastrarLeadSite({
        nome: nome.trim(),
        whatsapp,
        observacoes: observacoes.trim(),
      });
      setSucesso(true);
      setNome("");
      setWhatsapp("");
      setObservacoes("");
      setConsentimento(false);

      setBloqueado(true);
      try {
        window.localStorage.setItem(
          CHAVE_BLOQUEIO,
          String(Date.now() + DURACAO_BLOQUEIO_MS),
        );
      } catch {
        // armazenamento indisponível: o bloqueio vale só para esta sessão
      }
    } catch {
      setErroEnvio("Não foi possível enviar agora. Tente de novo em instantes.");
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
          <h2 className="m-0 font-titulo text-[38px] leading-[1.08] font-normal tracking-[-0.02em] text-salvia md:text-[56px] md:leading-[1.05]">
            Quer ser atendida pela Rose?
          </h2>
          <p className="m-0 max-w-110 text-texto-corpo">
            Deixe seu nome e seu WhatsApp. Ela entra em contato para indicar
            os produtos ideais para a sua pele.
          </p>
        </Revelar>

        <Revelar atraso={60} className="flex-1 basis-110">
        <form
          onSubmit={aoEnviar}
          noValidate
          className="flex h-full flex-col gap-4.5 rounded-[28px] bg-white p-8"
        >
          <input
            type="text"
            name="site"
            value={honeypot}
            onChange={(evento) => setHoneypot(evento.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute h-0 w-0 opacity-0"
          />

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
              className="h-12.5 rounded-[14px] border-[1.5px] border-borda-campo bg-creme md:rounded-2xl px-4 text-base transition-colors duration-200 ease-out focus:border-salvia"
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
              className="h-12.5 rounded-[14px] border-[1.5px] border-borda-campo bg-creme md:rounded-2xl px-4 text-base transition-colors duration-200 ease-out focus:border-salvia"
            />
            {erros.whatsapp && (
              <span id="erro-whatsapp" className="text-sm text-terracota-texto">
                {erros.whatsapp}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-1.5 text-[15px] font-medium">
            Observações (opcional)
            <textarea
              value={observacoes}
              onChange={(evento) => setObservacoes(evento.target.value)}
              placeholder="Alguma preferência ou informação que ajude a Rose a te atender"
              rows={3}
              maxLength={500}
              aria-invalid={Boolean(erros.observacoes)}
              aria-describedby={erros.observacoes ? "erro-observacoes" : undefined}
              className="rounded-[14px] border-[1.5px] border-borda-campo bg-creme md:rounded-2xl px-4 py-3 text-base transition-colors duration-200 ease-out focus:border-salvia"
            />
            {erros.observacoes && (
              <span id="erro-observacoes" className="text-sm text-terracota-texto">
                {erros.observacoes}
              </span>
            )}
          </label>

          <label className="flex items-start gap-2.5 text-sm text-salvia">
            <input
              type="checkbox"
              checked={consentimento}
              onChange={(evento) => setConsentimento(evento.target.checked)}
              aria-invalid={Boolean(erros.consentimento)}
              aria-describedby={erros.consentimento ? "erro-consentimento" : undefined}
              className="mt-0.5"
            />
            <span>
              Aceito receber mensagens da Rose pelo WhatsApp sobre os
              produtos da Naturê e a recompra. Veja nossa{" "}
              <Link href="/privacidade" className="text-terracota-texto underline">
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

          <Button
            type="submit"
            disabled={carregando || bloqueado}
            className="min-h-13 w-full rounded-full text-lg font-medium md:w-auto disabled:opacity-60"
          >
            {carregando ? "Enviando..." : "Quero ser atendida"}
          </Button>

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
