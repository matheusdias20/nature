"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  atualizarCliente,
  criarCliente,
  excluirCliente,
  excluirClienteComPedidos,
  listarClientes,
  listarPedidos,
} from "@/lib/firestore";
import {
  diasEntre,
  formatarContatoRelativo,
  formatarTempoRelativo,
  hojeSaoPaulo,
  pluralizarDias,
} from "@/lib/datas";
import type { Cliente, Pedido } from "@/types";
import Button from "@/components/Button";

type Aba = "todas" | "ativas" | "novo_contato";

const ABAS_MOBILE: [Aba, string][] = [
  ["todas", "Todas"],
  ["ativas", "Ativas"],
  ["novo_contato", "Novos"],
];

const CORES_AVATAR = [
  { bg: "var(--color-argila)", texto: "var(--color-argila-texto)" },
  { bg: "var(--color-ocre)", texto: "var(--color-grafite)" },
  { bg: "var(--color-salvia-clara-2)", texto: "var(--color-salvia)" },
];

function corAvatar(indice: number) {
  return CORES_AVATAR[indice % CORES_AVATAR.length];
}

function iniciais(nome: string): string {
  return nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase() ?? "")
    .join("");
}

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

function linkWhatsappCliente(whatsapp: string): string {
  const digitos = whatsapp.replace(/\D/g, "");
  const numero = digitos.startsWith("55") ? digitos : `55${digitos}`;
  return `https://wa.me/${numero}`;
}

function normalizarTexto(valor: string): string {
  return valor
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

function IconeSeta() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

function IconeVoltar() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

type Resumo = {
  cliente: Cliente;
  ultimoPedido: Pedido | null;
  pendente: Pedido | null;
  diasLembrete: number | null;
  grupo: 0 | 1 | 2 | 3;
};

export default function PaginaClientes() {
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  const [aba, setAba] = useState<Aba>("todas");
  const [busca, setBusca] = useState("");
  const [exibidos, setExibidos] = useState(9);
  const [selecionadoId, setSelecionadoId] = useState<string | null>(null);
  const [fichaMobileAberta, setFichaMobileAberta] = useState(false);

  const [formAberto, setFormAberto] = useState(false);
  const [formEditando, setFormEditando] = useState<Cliente | null>(null);
  const [formNome, setFormNome] = useState("");
  const [formWhatsapp, setFormWhatsapp] = useState("");
  const [formObservacoes, setFormObservacoes] = useState("");
  const [formConsentimento, setFormConsentimento] = useState(false);
  const [formErros, setFormErros] = useState<Record<string, string>>({});
  const [formSalvando, setFormSalvando] = useState(false);

  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  const [erroExclusao, setErroExclusao] = useState<string | null>(null);
  const [mensagemStatus, setMensagemStatus] = useState<string | null>(null);

  async function carregar() {
    setCarregando(true);
    setErro(false);
    try {
      const [listaClientes, listaPedidos] = await Promise.all([
        listarClientes(),
        listarPedidos(),
      ]);
      setClientes(listaClientes);
      setPedidos(listaPedidos);
    } catch {
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    Promise.all([listarClientes(), listarPedidos()])
      .then(([listaClientes, listaPedidos]) => {
        setClientes(listaClientes);
        setPedidos(listaPedidos);
      })
      .catch(() => setErro(true))
      .finally(() => setCarregando(false));
  }, []);

  const [filtroAnterior, setFiltroAnterior] = useState({ aba, busca });
  if (filtroAnterior.aba !== aba || filtroAnterior.busca !== busca) {
    setFiltroAnterior({ aba, busca });
    setExibidos(9);
  }

  const pedidosPorCliente = useMemo(() => {
    const mapa = new Map<string, Pedido[]>();
    for (const pedido of pedidos) {
      const lista = mapa.get(pedido.clienteId) ?? [];
      lista.push(pedido);
      mapa.set(pedido.clienteId, lista);
    }
    return mapa;
  }, [pedidos]);

  const resumos = useMemo<Resumo[]>(() => {
    const hoje = hojeSaoPaulo();
    return clientes.map((cliente) => {
      const pedidosCliente = pedidosPorCliente.get(cliente.id) ?? [];
      const ultimoPedido = pedidosCliente[0] ?? null;
      const pendentes = pedidosCliente
        .filter((pedido) => pedido.lembreteStatus === "pendente")
        .sort((a, b) => a.dataLembrete.localeCompare(b.dataLembrete));
      const pendente = pendentes[0] ?? null;
      const diasLembrete = pendente ? diasEntre(pendente.dataLembrete, hoje) : null;

      let grupo: 0 | 1 | 2 | 3 = 3;
      if (diasLembrete !== null) {
        if (diasLembrete < 0) grupo = 0;
        else if (diasLembrete === 0) grupo = 1;
        else grupo = 2;
      }

      return { cliente, ultimoPedido, pendente, diasLembrete, grupo };
    });
  }, [clientes, pedidosPorCliente]);

  const contagem = useMemo(
    () => ({
      todas: clientes.length,
      ativas: clientes.filter((cliente) => cliente.status === "ativa").length,
      novo_contato: clientes.filter((cliente) => cliente.status === "novo_contato")
        .length,
    }),
    [clientes],
  );

  const novosContatos = useMemo(
    () =>
      clientes
        .filter((cliente) => cliente.status === "novo_contato")
        .sort((a, b) => b.criadoEm.localeCompare(a.criadoEm)),
    [clientes],
  );

  const filtrados = useMemo(() => {
    const buscaNormalizada = normalizarTexto(busca.trim());
    const buscaDigitos = busca.replace(/\D/g, "");

    return resumos
      .filter((item) => {
        if (aba === "ativas" && item.cliente.status !== "ativa") return false;
        if (aba === "novo_contato" && item.cliente.status !== "novo_contato") {
          return false;
        }
        if (!busca.trim()) return true;
        const nomeOk = normalizarTexto(item.cliente.nome).includes(buscaNormalizada);
        const foneOk =
          buscaDigitos.length > 0 &&
          item.cliente.whatsapp.replace(/\D/g, "").includes(buscaDigitos);
        return nomeOk || foneOk;
      })
      .sort((a, b) => {
        if (a.grupo !== b.grupo) return a.grupo - b.grupo;
        if (a.grupo === 2) return (a.diasLembrete ?? 0) - (b.diasLembrete ?? 0);
        return a.cliente.nome.localeCompare(b.cliente.nome, "pt-BR");
      });
  }, [resumos, aba, busca]);

  const visiveis = filtrados.slice(0, exibidos);

  const clienteSelecionada = useMemo(() => {
    const encontrado = filtrados.find((item) => item.cliente.id === selecionadoId);
    return encontrado ?? filtrados[0] ?? null;
  }, [filtrados, selecionadoId]);

  const historicoSelecionada = clienteSelecionada
    ? (pedidosPorCliente.get(clienteSelecionada.cliente.id) ?? [])
    : [];

  async function aceitarContato(id: string) {
    await atualizarCliente(id, { status: "ativa" });
    setClientes((lista) =>
      lista.map((cliente) =>
        cliente.id === id ? { ...cliente, status: "ativa" } : cliente,
      ),
    );
  }

  async function descartarContato(id: string) {
    if (!window.confirm("Descartar este contato? Ele será apagado.")) return;
    await excluirCliente(id);
    setClientes((lista) => lista.filter((cliente) => cliente.id !== id));
  }

  function abrirNovo() {
    setFormEditando(null);
    setFormNome("");
    setFormWhatsapp("");
    setFormObservacoes("");
    setFormConsentimento(false);
    setFormErros({});
    setConfirmandoExclusao(false);
    setErroExclusao(null);
    setFormAberto(true);
  }

  function abrirEditar(cliente: Cliente) {
    setFormEditando(cliente);
    setFormNome(cliente.nome);
    setFormWhatsapp(formatarWhatsapp(cliente.whatsapp));
    setFormObservacoes(cliente.observacoes);
    setFormConsentimento(cliente.consentimentoLgpd);
    setFormErros({});
    setConfirmandoExclusao(false);
    setErroExclusao(null);
    setFormAberto(true);
  }

  async function salvarFormulario(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const erros: Record<string, string> = {};
    const digitos = formWhatsapp.replace(/\D/g, "");

    if (!formNome.trim()) erros.nome = "Informe o nome";
    if (digitos.length < 10) erros.whatsapp = "Informe um WhatsApp com DDD";
    if (!formEditando && !formConsentimento) {
      erros.consentimento = "Marque a autorização para salvar";
    }

    setFormErros(erros);
    if (Object.keys(erros).length > 0) return;

    setFormSalvando(true);
    try {
      if (formEditando) {
        await atualizarCliente(formEditando.id, {
          nome: formNome.trim(),
          whatsapp: digitos,
          observacoes: formObservacoes,
          consentimentoLgpd: formConsentimento,
        });
        setClientes((lista) =>
          lista.map((cliente) =>
            cliente.id === formEditando.id
              ? {
                  ...cliente,
                  nome: formNome.trim(),
                  whatsapp: digitos,
                  observacoes: formObservacoes,
                  consentimentoLgpd: formConsentimento,
                }
              : cliente,
          ),
        );
        setSelecionadoId(formEditando.id);
      } else {
        const novaCliente = await criarCliente({
          nome: formNome.trim(),
          whatsapp: digitos,
          observacoes: formObservacoes,
          origem: "rose",
          status: "ativa",
          consentimentoLgpd: formConsentimento,
        });
        setClientes((lista) => [...lista, novaCliente]);
        setSelecionadoId(novaCliente.id);
      }
      setFormAberto(false);
    } catch {
      setFormErros({ geral: "Não foi possível salvar. Tente de novo." });
    } finally {
      setFormSalvando(false);
    }
  }

  async function confirmarExclusao() {
    if (!formEditando) return;
    setExcluindo(true);
    setErroExclusao(null);
    try {
      await excluirClienteComPedidos(formEditando.id);
      setClientes((lista) =>
        lista.filter((cliente) => cliente.id !== formEditando.id),
      );
      setPedidos((lista) =>
        lista.filter((pedido) => pedido.clienteId !== formEditando.id),
      );
      setSelecionadoId(null);
      setFichaMobileAberta(false);
      setConfirmandoExclusao(false);
      setFormAberto(false);
      setMensagemStatus("Cliente excluída.");
      setTimeout(() => setMensagemStatus(null), 4000);
    } catch {
      setErroExclusao("Não foi possível excluir. Tente de novo.");
    } finally {
      setExcluindo(false);
    }
  }

  function textoLembrete(item: Resumo): { texto: string; bg: string; cor: string } {
    if (item.diasLembrete === null) {
      return { texto: "Sem lembrete", bg: "var(--color-neutro)", cor: "var(--color-texto-secundario)" };
    }
    if (item.diasLembrete < 0) {
      return {
        texto: `Atrasada ${pluralizarDias(Math.abs(item.diasLembrete))}`,
        bg: "var(--color-argila)",
        cor: "var(--color-argila-texto)",
      };
    }
    if (item.diasLembrete === 0) {
      return { texto: "Hoje", bg: "var(--color-salvia)", cor: "var(--color-creme)" };
    }
    return { texto: `Em ${pluralizarDias(item.diasLembrete)}`, bg: "var(--color-ocre)", cor: "var(--color-ocre-texto)" };
  }

  function etiquetaCurtaCliente(item: Resumo): { texto: string; bg: string; cor: string } {
    if (item.diasLembrete === null) {
      return { texto: "Sem lembrete", bg: "var(--color-neutro)", cor: "var(--color-texto-secundario)" };
    }
    if (item.diasLembrete < 0) {
      return { texto: pluralizarDias(Math.abs(item.diasLembrete)), bg: "var(--color-argila)", cor: "var(--color-argila-texto)" };
    }
    if (item.diasLembrete === 0) {
      return { texto: "Hoje", bg: "var(--color-salvia)", cor: "var(--color-creme)" };
    }
    return { texto: `Em ${pluralizarDias(item.diasLembrete)}`, bg: "var(--color-ocre)", cor: "var(--color-ocre-texto)" };
  }

  function abrirFichaMobile(id: string) {
    setSelecionadoId(id);
    setFichaMobileAberta(true);
  }

  function cartaoNovoContato(contato: Cliente, indice: number) {
    const cor = corAvatar(indice);
    return (
      <div
        key={contato.id}
        className="flex flex-col gap-3 rounded-[22px] bg-white p-3.5 md:flex-row md:flex-wrap md:items-center md:gap-3.5"
      >
        <div className="flex items-center gap-3.5 md:contents">
          <span
            aria-hidden="true"
            style={{ backgroundColor: cor.bg, color: cor.texto }}
            className="flex h-11.5 w-11.5 shrink-0 items-center justify-center rounded-full text-[15px] font-medium"
          >
            {iniciais(contato.nome)}
          </span>
          <div className="min-w-0 flex-1 basis-50">
            <div className="font-medium">{contato.nome}</div>
            <div className="text-sm text-texto-secundario">
              {formatarWhatsapp(contato.whatsapp)}, pelo site{" "}
              {formatarContatoRelativo(contato.criadoEm)}
            </div>
          </div>
        </div>
        {contato.consentimentoLgpd && (
          <span className="self-start rounded-full bg-salvia-clara px-3 py-1 text-[13px] font-medium whitespace-nowrap text-salvia md:self-center">
            Aceitou contato (LGPD)
          </span>
        )}
        <div className="flex gap-2 md:contents">
          <Button
            onClick={() => aceitarContato(contato.id)}
            className="min-h-11 flex-1 justify-center rounded-full px-4.5 text-[15px] font-medium md:flex-none md:min-w-30"
          >
            Aceitar
          </Button>
          <Button
            variante="perigo-contorno"
            onClick={() => descartarContato(contato.id)}
            className="min-h-11 flex-1 justify-center rounded-full px-4.5 text-[15px] font-medium md:flex-none md:min-w-30"
          >
            Descartar
          </Button>
        </div>
      </div>
    );
  }

  function linhaClienteMobile(item: Resumo, indice: number) {
    const cor = corAvatar(indice);
    const etiqueta = etiquetaCurtaCliente(item);

    return (
      <button
        key={item.cliente.id}
        type="button"
        onClick={() => abrirFichaMobile(item.cliente.id)}
        className="flex items-center gap-3 rounded-[22px] bg-creme p-3.5 text-left"
      >
        <span
          aria-hidden="true"
          style={{ backgroundColor: cor.bg, color: cor.texto }}
          className="flex h-11.5 w-11.5 shrink-0 items-center justify-center rounded-full text-[15px] font-medium"
        >
          {iniciais(item.cliente.nome)}
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <div className="truncate font-medium">{item.cliente.nome}</div>
          <div className="truncate text-sm text-texto-secundario">
            {item.pendente ? item.pendente.produtoNome : "Ainda sem pedidos"}
          </div>
        </div>
        <span
          style={{ backgroundColor: etiqueta.bg, color: etiqueta.cor }}
          className="shrink-0 rounded-full px-3 py-1 text-[13px] font-medium whitespace-nowrap"
        >
          {etiqueta.texto}
        </span>
      </button>
    );
  }

  const rodapeLista = (
    <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1 text-sm text-texto-secundario">
      <span>
        Mostrando {visiveis.length} de {filtrados.length} clientes
      </span>
      {exibidos < filtrados.length && (
        <Button
          variante="contorno"
          onClick={() => setExibidos((valor) => valor + 9)}
          className="min-h-11 rounded-full px-4.5 text-[15px] font-medium"
        >
          Ver mais
        </Button>
      )}
    </div>
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Cabeçalho: desktop (a partir de 768px) */}
      <div className="hidden flex-wrap items-end justify-between gap-4 px-3 pt-2 pb-1 md:flex">
        <div className="flex flex-col gap-3">
          <span className="self-start rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
            Área da consultora
          </span>
          <h1 className="m-0 font-titulo text-6xl leading-none font-normal tracking-tight text-salvia">
            Clientes
          </h1>
        </div>
        <Button
          onClick={abrirNovo}
          className="min-h-13 gap-2 rounded-full px-7 font-medium"
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Nova cliente
        </Button>
      </div>

      {/* Cabeçalho: mobile (abaixo de 768px), escondido quando a ficha está aberta */}
      {!fichaMobileAberta && (
        <div className="flex flex-col gap-3 px-1 pt-1 pb-1 md:hidden">
          <span className="self-start rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
            Área da consultora
          </span>
          <h1 className="m-0 font-titulo text-[42px] leading-[1.02] font-normal tracking-tight text-salvia">
            Clientes
          </h1>
          <Button
            onClick={abrirNovo}
            className="min-h-13 w-full justify-center gap-2 rounded-full font-medium"
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Nova cliente
          </Button>
        </div>
      )}

      {mensagemStatus && (
        <p role="status" className="m-0 px-3 text-sm font-medium text-salvia">
          {mensagemStatus}
        </p>
      )}

      {carregando ? (
        <p className="px-3 text-texto-secundario">Carregando...</p>
      ) : erro ? (
        <div className="flex flex-col items-start gap-4 rounded-[36px] border border-borda bg-white p-9">
          <p className="m-0 text-foreground">
            Não foi possível carregar. Tente de novo.
          </p>
          <Button onClick={carregar} className="min-h-12 rounded-full px-6 font-medium">
            Tentar de novo
          </Button>
        </div>
      ) : clientes.length === 0 ? (
        <div className="flex flex-col items-start gap-4 rounded-[36px] border border-borda bg-white p-9">
          <p className="m-0 text-foreground">
            Nenhuma cliente por aqui ainda. Cadastre a primeira em Nova cliente.
          </p>
        </div>
      ) : (
        <>
          {/* Novos contatos: desktop */}
          {novosContatos.length > 0 && (
            <section
              aria-label="Novos contatos do site"
              className="hidden flex-col gap-3 rounded-[40px] bg-salvia-clara p-6 md:flex"
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5 px-1.5">
                <h2 className="m-0 font-titulo text-[30px] leading-none font-normal tracking-[-0.01em] text-salvia">
                  Novos contatos do site
                </h2>
                <span className="rounded-full bg-salvia px-3 py-1 text-[13px] font-medium whitespace-nowrap text-creme">
                  {novosContatos.length} aguardando
                </span>
              </div>
              {novosContatos.map((contato, indice) => cartaoNovoContato(contato, indice))}
            </section>
          )}

          {/* Novos contatos: mobile */}
          {novosContatos.length > 0 && !fichaMobileAberta && (
            <section
              aria-label="Novos contatos do site"
              className="flex flex-col gap-3 rounded-4xl bg-salvia-clara p-4 md:hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5 px-1">
                <h2 className="m-0 font-titulo text-2xl leading-none font-normal tracking-[-0.02em] text-salvia">
                  Novos contatos do site
                </h2>
                <span className="rounded-full bg-salvia px-3 py-1 text-[13px] font-medium whitespace-nowrap text-creme">
                  {novosContatos.length} aguardando
                </span>
              </div>
              {novosContatos.map((contato, indice) => cartaoNovoContato(contato, indice))}
            </section>
          )}

          {/* Lista + detalhe: desktop */}
          <div className="hidden flex-wrap items-start gap-5 md:flex">
            <section
              aria-label="Lista de clientes"
              className="flex min-w-0 flex-1 basis-140 flex-col gap-3 rounded-[36px] border border-borda bg-white p-7"
            >
              <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
                <h2 className="m-0 font-titulo text-[34px] leading-none font-normal tracking-[-0.01em] text-salvia">
                  Todas as clientes
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ["todas", "Todas"],
                      ["ativas", "Ativas"],
                      ["novo_contato", "Novo contato"],
                    ] as [Aba, string][]
                  ).map(([valor, rotulo]) => (
                    <button
                      key={valor}
                      type="button"
                      onClick={() => setAba(valor)}
                      className={`min-h-11 rounded-full px-4 text-sm md:min-h-10 ${
                        aba === valor
                          ? "bg-salvia font-medium text-creme"
                          : "bg-transparent text-salvia"
                      }`}
                    >
                      {rotulo} <span className="opacity-70">{contagem[valor]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex min-h-13 items-center gap-2.5 rounded-full border-[1.5px] border-borda bg-creme px-5">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="shrink-0 text-texto-secundario"
                >
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="M16 16l4 4" />
                </svg>
                <input
                  type="search"
                  value={busca}
                  onChange={(evento) => setBusca(evento.target.value)}
                  placeholder="Buscar por nome ou WhatsApp"
                  aria-label="Buscar cliente"
                  className="flex-1 border-0 bg-transparent text-base text-foreground outline-none"
                />
              </label>

              {visiveis.length === 0 ? (
                <p className="px-2 py-4 text-texto-secundario">
                  Nenhuma cliente encontrada.
                </p>
              ) : (
                <>
                  <div className="hidden gap-3 px-3.5 pt-1.5 text-xs font-medium tracking-[0.08em] text-texto-secundario uppercase sm:flex">
                    <span className="w-11.5 shrink-0" />
                    <span className="min-w-0 flex-1 basis-37.5">Cliente</span>
                    <span className="min-w-0 flex-1 basis-37.5">Último pedido</span>
                    <span className="shrink-0 text-right">Lembrete</span>
                  </div>

                  {visiveis.map((item, indice) => {
                    const cor = corAvatar(indice);
                    const selecionada = clienteSelecionada?.cliente.id === item.cliente.id;
                    const lembrete = textoLembrete(item);

                    return (
                      <button
                        key={item.cliente.id}
                        type="button"
                        onClick={() => setSelecionadoId(item.cliente.id)}
                        className={`flex flex-wrap items-center gap-3 rounded-[22px] border-2 p-3.5 text-left sm:flex-nowrap ${
                          selecionada
                            ? "border-salvia bg-salvia-clara"
                            : "border-transparent bg-creme"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: cor.bg, color: cor.texto }}
                          className="flex h-11.5 w-11.5 shrink-0 items-center justify-center rounded-full text-[15px] font-medium"
                        >
                          {iniciais(item.cliente.nome)}
                        </span>
                        <div className="min-w-0 flex-1 basis-37.5">
                          <div className="flex items-center gap-2 font-medium">
                            <span className="min-w-0 truncate">{item.cliente.nome}</span>
                            <span
                              className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium whitespace-nowrap ${
                                item.cliente.origem === "rose"
                                  ? "bg-salvia-clara text-salvia"
                                  : "bg-ocre text-ocre-texto"
                              }`}
                            >
                              {item.cliente.origem === "rose" ? "Rose" : "Site"}
                            </span>
                          </div>
                          <div className="truncate text-sm text-texto-secundario">
                            {formatarWhatsapp(item.cliente.whatsapp)}
                          </div>
                        </div>
                        <div className="min-w-0 flex-1 basis-37.5 text-sm leading-tight">
                          {item.ultimoPedido ? (
                            <>
                              <div className="truncate">{item.ultimoPedido.produtoNome}</div>
                              <div className="text-texto-secundario">
                                {formatarTempoRelativo(item.ultimoPedido.dataPedido)}
                              </div>
                            </>
                          ) : (
                            <div>Ainda sem pedidos</div>
                          )}
                        </div>
                        <div className="shrink-0 text-right">
                          <span
                            style={{ backgroundColor: lembrete.bg, color: lembrete.cor }}
                            className="inline-block rounded-full px-3 py-1 text-[13px] font-medium whitespace-nowrap"
                          >
                            {lembrete.texto}
                          </span>
                        </div>
                      </button>
                    );
                  })}

                  {rodapeLista}
                </>
              )}
            </section>

            {clienteSelecionada && (
              <aside
                aria-label="Detalhe da cliente"
                className="flex min-w-0 flex-1 basis-85 flex-col gap-5 rounded-[36px] bg-salvia p-8 text-creme lg:max-w-105"
              >
                <span className="self-start rounded-full border border-salvia-clara px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
                  {clienteSelecionada.cliente.origem === "rose"
                    ? "Cliente da Rose"
                    : "Cliente do site"}
                </span>
                <h2 className="m-0 font-titulo text-[44px] leading-[1.05] font-normal tracking-tight">
                  {clienteSelecionada.cliente.nome}
                </h2>
                <div className="text-base text-salvia-clara">
                  {formatarWhatsapp(clienteSelecionada.cliente.whatsapp)}
                </div>

                {clienteSelecionada.cliente.observacoes && (
                  <div className="rounded-[20px] bg-salvia-suave px-4 py-3.5">
                    <div className="mb-1 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
                      Observações
                    </div>
                    <div className="text-[15px]">
                      {clienteSelecionada.cliente.observacoes}
                    </div>
                  </div>
                )}

                <div className="rounded-[20px] bg-argila px-4 py-3.5 text-foreground">
                  <div className="mb-1 text-xs font-medium tracking-[0.08em] text-terracota-texto uppercase">
                    Próximo lembrete
                  </div>
                  {clienteSelecionada.pendente ? (
                    <>
                      <div className="font-medium">
                        {clienteSelecionada.pendente.produtoNome}
                      </div>
                      <div className="text-sm text-argila-texto-suave">
                        {clienteSelecionada.diasLembrete === 0
                          ? "Para contatar hoje"
                          : (clienteSelecionada.diasLembrete ?? 0) < 0
                            ? `Atrasado há ${pluralizarDias(Math.abs(clienteSelecionada.diasLembrete ?? 0))}`
                            : `Em ${pluralizarDias(clienteSelecionada.diasLembrete ?? 0)}`}
                      </div>
                    </>
                  ) : (
                    <div className="text-sm">Sem lembrete no momento</div>
                  )}
                </div>

                <div>
                  <div className="mb-1.5 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
                    Histórico de pedidos
                  </div>
                  {historicoSelecionada.length === 0 ? (
                    <p className="m-0 border-t border-salvia-suave py-3 text-sm text-salvia-clara">
                      Ainda sem pedidos
                    </p>
                  ) : (
                    historicoSelecionada.map((pedido) => (
                      <div
                        key={pedido.id}
                        className="flex justify-between gap-3 border-t border-salvia-suave py-3"
                      >
                        <div className="leading-tight">
                          <div className="font-medium">{pedido.produtoNome}</div>
                          <div className="text-sm text-salvia-clara">
                            {pedido.quantidade === 1
                              ? "1 unidade"
                              : `${pedido.quantidade} unidades`}
                          </div>
                        </div>
                        <div className="text-sm whitespace-nowrap text-salvia-clara">
                          {formatarTempoRelativo(pedido.dataPedido)}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <Button
                  href={linkWhatsappCliente(clienteSelecionada.cliente.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variante="claro"
                  className="min-h-13 justify-center gap-2 rounded-full font-medium"
                >
                  Chamar no WhatsApp
                  <IconeSeta />
                </Button>
                <Button
                  href={`/painel/pedidos/novo?clienteId=${clienteSelecionada.cliente.id}`}
                  variante="contorno"
                  className="min-h-12 justify-center rounded-full border-salvia-clara font-medium text-creme"
                >
                  Novo pedido para a {clienteSelecionada.cliente.nome.split(" ")[0]}
                </Button>
                <button
                  type="button"
                  onClick={() => abrirEditar(clienteSelecionada.cliente)}
                  className="self-center text-[15px] text-salvia-clara"
                >
                  Editar dados
                </button>
              </aside>
            )}
          </div>

          {/* Lista: mobile */}
          {!fichaMobileAberta && (
            <section
              aria-label="Lista de clientes"
              className="flex flex-col gap-3 rounded-4xl border border-borda bg-white p-3.5 md:hidden"
            >
              <div role="tablist" className="flex gap-1">
                {ABAS_MOBILE.map(([valor, rotulo]) => (
                  <button
                    key={valor}
                    type="button"
                    role="tab"
                    aria-selected={aba === valor}
                    onClick={() => setAba(valor)}
                    className={`flex min-h-10 flex-1 items-center justify-center rounded-full text-sm ${
                      aba === valor ? "bg-salvia font-medium text-creme" : "bg-transparent text-salvia"
                    }`}
                  >
                    {rotulo}
                  </button>
                ))}
              </div>

              <label className="flex min-h-13 items-center gap-2.5 rounded-full border-[1.5px] border-borda bg-creme px-5">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="shrink-0 text-texto-secundario"
                >
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="M16 16l4 4" />
                </svg>
                <input
                  type="search"
                  value={busca}
                  onChange={(evento) => setBusca(evento.target.value)}
                  placeholder="Buscar por nome"
                  aria-label="Buscar cliente"
                  className="flex-1 border-0 bg-transparent text-base text-foreground outline-none"
                />
              </label>

              {visiveis.length === 0 ? (
                <p className="px-2 py-4 text-texto-secundario">
                  Nenhuma cliente encontrada.
                </p>
              ) : (
                <>
                  <div className="flex flex-col gap-2.5">
                    {visiveis.map((item, indice) => linhaClienteMobile(item, indice))}
                  </div>
                  {rodapeLista}
                </>
              )}
            </section>
          )}

          {/* Ficha da cliente: mobile */}
          {fichaMobileAberta && clienteSelecionada && (
            <div className="flex flex-col gap-3 md:hidden">
              <button
                type="button"
                onClick={() => setFichaMobileAberta(false)}
                className="flex min-h-11 items-center gap-1 self-start px-1 text-[15px] text-salvia"
              >
                <IconeVoltar />
                Clientes
              </button>
              <section
                aria-label="Detalhe da cliente"
                className="flex flex-col gap-4.5 rounded-4xl bg-salvia p-4.5 text-creme"
              >
                <span className="self-start rounded-full border border-salvia-clara px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
                  {clienteSelecionada.cliente.origem === "rose"
                    ? "Cliente da Rose"
                    : "Cliente do site"}
                </span>
                <h2 className="m-0 font-titulo text-[40px] leading-[1.08] font-normal tracking-[-0.02em]">
                  {clienteSelecionada.cliente.nome}
                </h2>
                <div className="text-base text-salvia-clara">
                  {formatarWhatsapp(clienteSelecionada.cliente.whatsapp)}
                </div>

                {clienteSelecionada.cliente.observacoes && (
                  <div className="rounded-[20px] bg-salvia-suave px-4 py-3.5">
                    <div className="mb-1 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
                      Observações
                    </div>
                    <div className="text-[15px]">
                      {clienteSelecionada.cliente.observacoes}
                    </div>
                  </div>
                )}

                <div className="rounded-[20px] bg-argila px-4 py-3.5 text-foreground">
                  <div className="mb-1 text-xs font-medium tracking-[0.08em] text-terracota-texto uppercase">
                    Próximo lembrete
                  </div>
                  {clienteSelecionada.pendente ? (
                    <>
                      <div className="font-medium">
                        {clienteSelecionada.pendente.produtoNome}
                      </div>
                      <div className="text-sm text-argila-texto-suave">
                        {clienteSelecionada.diasLembrete === 0
                          ? "Para contatar hoje"
                          : (clienteSelecionada.diasLembrete ?? 0) < 0
                            ? `Atrasado há ${pluralizarDias(Math.abs(clienteSelecionada.diasLembrete ?? 0))}`
                            : `Em ${pluralizarDias(clienteSelecionada.diasLembrete ?? 0)}`}
                      </div>
                    </>
                  ) : (
                    <div className="text-sm">Sem lembrete no momento</div>
                  )}
                </div>

                <div>
                  <div className="mb-1.5 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
                    Histórico de pedidos
                  </div>
                  {historicoSelecionada.length === 0 ? (
                    <p className="m-0 border-t border-salvia-suave py-3 text-sm text-salvia-clara">
                      Ainda sem pedidos
                    </p>
                  ) : (
                    historicoSelecionada.map((pedido) => (
                      <div
                        key={pedido.id}
                        className="flex justify-between gap-3 border-t border-salvia-suave py-3"
                      >
                        <div className="leading-tight">
                          <div className="font-medium">{pedido.produtoNome}</div>
                          <div className="text-sm text-salvia-clara">
                            {pedido.quantidade === 1
                              ? "1 unidade"
                              : `${pedido.quantidade} unidades`}
                          </div>
                        </div>
                        <div className="text-sm whitespace-nowrap text-salvia-clara">
                          {formatarTempoRelativo(pedido.dataPedido)}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <Button
                  href={linkWhatsappCliente(clienteSelecionada.cliente.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variante="claro"
                  className="min-h-13 w-full justify-center gap-2 rounded-full font-medium"
                >
                  Chamar no WhatsApp
                  <IconeSeta />
                </Button>
                <Button
                  href={`/painel/pedidos/novo?clienteId=${clienteSelecionada.cliente.id}`}
                  variante="contorno"
                  className="min-h-12 w-full justify-center rounded-full border-salvia-clara font-medium text-creme"
                >
                  Novo pedido para a {clienteSelecionada.cliente.nome.split(" ")[0]}
                </Button>
                <button
                  type="button"
                  onClick={() => abrirEditar(clienteSelecionada.cliente)}
                  className="min-h-11 self-center text-[15px] text-salvia-clara"
                >
                  Editar dados
                </button>
              </section>
            </div>
          )}
        </>
      )}

      {formAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-grafite/50 p-5">
          <form
            onSubmit={salvarFormulario}
            className="flex w-full max-w-[min(720px,calc(100vw-48px))] flex-col gap-5 rounded-[36px] bg-white p-10"
          >
            <h2 className="m-0 font-titulo text-3xl font-normal text-salvia">
              {formEditando ? "Editar cliente" : "Nova cliente"}
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[15px] font-medium">
                Nome
                <input
                  value={formNome}
                  onChange={(evento) => setFormNome(evento.target.value)}
                  className="h-13 rounded-2xl border-[1.5px] border-borda-campo bg-creme px-4 text-base text-foreground"
                />
                {formErros.nome && (
                  <span className="text-sm text-terracota-texto">{formErros.nome}</span>
                )}
              </label>

              <label className="flex flex-col gap-1.5 text-[15px] font-medium">
                WhatsApp
                <input
                  value={formWhatsapp}
                  onChange={(evento) =>
                    setFormWhatsapp(formatarWhatsapp(evento.target.value))
                  }
                  placeholder="(13) 98801-2234"
                  className="h-13 rounded-2xl border-[1.5px] border-borda-campo bg-creme px-4 text-base text-foreground"
                />
                {formErros.whatsapp && (
                  <span className="text-sm text-terracota-texto">
                    {formErros.whatsapp}
                  </span>
                )}
              </label>
            </div>

            <label className="flex flex-col gap-1.5 text-[15px] font-medium">
              Observações
              <textarea
                value={formObservacoes}
                onChange={(evento) => setFormObservacoes(evento.target.value)}
                rows={3}
                className="rounded-2xl border-[1.5px] border-borda-campo bg-creme p-4 text-base text-foreground"
              />
            </label>

            <label className="flex items-start gap-2.5 text-[15px] text-salvia">
              <input
                type="checkbox"
                checked={formConsentimento}
                onChange={(evento) => setFormConsentimento(evento.target.checked)}
                className="mt-0.5"
              />
              <span>
                A cliente autorizou receber mensagens da Rose pelo WhatsApp
                sobre os produtos e a recompra. Veja a{" "}
                <Link
                  href="/privacidade"
                  target="_blank"
                  className="underline"
                >
                  política de privacidade
                </Link>
                .
              </span>
            </label>
            {formErros.consentimento && (
              <span className="-mt-3 text-sm text-terracota-texto">
                {formErros.consentimento}
              </span>
            )}
            {formErros.geral && (
              <p className="m-0 rounded-[20px] bg-argila px-4.5 py-3 text-sm text-terracota-texto">
                {formErros.geral}
              </p>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Button
                type="submit"
                disabled={formSalvando}
                className="min-h-13.5 w-full justify-center rounded-full px-8 font-medium"
              >
                {formSalvando ? "Salvando..." : "Salvar"}
              </Button>
              <Button
                type="button"
                variante="contorno"
                onClick={() => setFormAberto(false)}
                className="min-h-13.5 w-full justify-center rounded-full px-8 font-medium"
              >
                Cancelar
              </Button>
            </div>

            {formEditando && (
              <div className="mt-1 border-t border-borda pt-5">
                <Button
                  type="button"
                  variante="perigo-contorno"
                  onClick={() => {
                    setErroExclusao(null);
                    setConfirmandoExclusao(true);
                  }}
                  className="min-h-13 w-full justify-center rounded-full px-8 font-medium"
                >
                  Excluir cliente
                </Button>
              </div>
            )}
          </form>
        </div>
      )}

      {confirmandoExclusao && formEditando && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-grafite/50 p-5">
          <div className="flex w-full max-w-[min(480px,calc(100vw-48px))] flex-col gap-4 rounded-[28px] bg-white p-7">
            <h2 className="m-0 font-titulo text-2xl font-normal text-salvia">
              Excluir {formEditando.nome}?
            </h2>
            <p className="m-0 text-[15px] text-texto-secundario">
              Os dados e o histórico de pedidos dessa cliente serão apagados.
              Isso não pode ser desfeito.
            </p>
            {erroExclusao && (
              <p className="m-0 rounded-[20px] bg-argila px-4.5 py-3 text-sm text-terracota-texto">
                {erroExclusao}
              </p>
            )}
            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variante="perigo"
                onClick={confirmarExclusao}
                disabled={excluindo}
                className="min-h-12 w-full justify-center rounded-full px-7 font-medium"
              >
                {excluindo ? "Excluindo..." : "Excluir"}
              </Button>
              <Button
                type="button"
                variante="contorno"
                onClick={() => setConfirmandoExclusao(false)}
                disabled={excluindo}
                className="min-h-12 w-full justify-center rounded-full px-7 font-medium"
              >
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
