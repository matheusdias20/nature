"use client";

import { useEffect, useMemo, useState } from "react";
import Button from "@/components/Button";
import Foto from "@/components/Foto";
import IconeSeta from "@/components/IconeSeta";
import {
  listarClientes,
  listarLembretesPendentes,
  listarProdutos,
  marcarLembreteAtendido,
  type LembretePendente,
} from "@/lib/firestore";
import { diasEntre, hojeSaoPaulo, pluralizarDias } from "@/lib/datas";
import { gerarMensagem, totalVersoesMensagem } from "@/lib/mensagens";
import { produtosVitrine } from "@/lib/vitrine";
import type { Cliente, ClasseLembrete, Produto } from "@/types";

type Aba = "todas" | "atrasada" | "hoje" | "semana";

const ABAS: [Aba, string][] = [
  ["todas", "Todas"],
  ["atrasada", "Atrasadas"],
  ["hoje", "Hoje"],
  ["semana", "Semana"],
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

function buscarImagemProduto(nomeProduto: string): string {
  const encontrado = produtosVitrine.find((item) => item.nome === nomeProduto);
  return encontrado?.imagem ?? "modelo-principal.png";
}

function numeroWhatsapp(whatsapp: string): string {
  const digitos = whatsapp.replace(/\D/g, "");
  return digitos.startsWith("55") ? digitos.slice(2) : digitos;
}

type Linha = { cliente: Cliente; lembrete: LembretePendente; classe: ClasseLembrete };

function textoChip(classe: ClasseLembrete, diasLembrete: number): string {
  if (classe === "atrasada") return `Atrasada há ${pluralizarDias(Math.abs(diasLembrete))}`;
  if (classe === "hoje") return "Hoje";
  return `Em ${pluralizarDias(diasLembrete)}`;
}

function etiquetaCurtaMobile(classe: ClasseLembrete, diasLembrete: number): string {
  if (classe === "atrasada") return pluralizarDias(Math.abs(diasLembrete));
  if (classe === "hoje") return "Hoje";
  return `Em ${pluralizarDias(diasLembrete)}`;
}

function coresChip(classe: ClasseLembrete): { bg: string; cor: string } {
  if (classe === "atrasada") return { bg: "var(--color-argila)", cor: "var(--color-argila-texto)" };
  if (classe === "hoje") return { bg: "var(--color-salvia)", cor: "var(--color-creme)" };
  return { bg: "var(--color-ocre)", cor: "var(--color-ocre-texto)" };
}

function IconeWhatsapp() {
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
      <path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8L4 20Z" />
    </svg>
  );
}

export default function PaginaPainel() {
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [lembretes, setLembretes] = useState<LembretePendente[]>([]);
  const [produtos, setProdutos] = useState<Produto[]>([]);

  const [aba, setAba] = useState<Aba>("todas");
  const [selecionadoId, setSelecionadoId] = useState<string | null>(null);
  const [indiceMensagem, setIndiceMensagem] = useState(0);
  const [textoMensagem, setTextoMensagem] = useState("");
  const [folhaAberta, setFolhaAberta] = useState(false);

  async function carregar() {
    setCarregando(true);
    setErro(false);
    try {
      const [listaClientes, listaLembretes, listaProdutos] = await Promise.all([
        listarClientes(),
        listarLembretesPendentes(),
        listarProdutos(),
      ]);
      setClientes(listaClientes);
      setLembretes(listaLembretes);
      setProdutos(listaProdutos);
    } catch {
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    Promise.all([listarClientes(), listarLembretesPendentes(), listarProdutos()])
      .then(([listaClientes, listaLembretes, listaProdutos]) => {
        setClientes(listaClientes);
        setLembretes(listaLembretes);
        setProdutos(listaProdutos);
      })
      .catch(() => setErro(true))
      .finally(() => setCarregando(false));
  }, []);

  useEffect(() => {
    if (!folhaAberta) return;
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === "Escape") setFolhaAberta(false);
    }
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [folhaAberta]);

  const clientesPorId = useMemo(() => {
    const mapa = new Map<string, Cliente>();
    for (const cliente of clientes) mapa.set(cliente.id, cliente);
    return mapa;
  }, [clientes]);

  const produtosPorId = useMemo(() => {
    const mapa = new Map<string, Produto>();
    for (const produto of produtos) mapa.set(produto.id, produto);
    return mapa;
  }, [produtos]);

  const linhas = useMemo<Linha[]>(() => {
    const vistos = new Set<string>();
    const resultado: Linha[] = [];
    for (const lembrete of lembretes) {
      if (lembrete.classe === "futuro") continue;
      if (vistos.has(lembrete.clienteId)) continue;
      const cliente = clientesPorId.get(lembrete.clienteId);
      if (!cliente) continue;
      vistos.add(lembrete.clienteId);
      resultado.push({ cliente, lembrete, classe: lembrete.classe });
    }
    return resultado;
  }, [lembretes, clientesPorId]);

  const atrasadas = useMemo(() => linhas.filter((l) => l.classe === "atrasada"), [linhas]);
  const deHoje = useMemo(() => linhas.filter((l) => l.classe === "hoje"), [linhas]);
  const daSemana = useMemo(() => linhas.filter((l) => l.classe === "semana"), [linhas]);

  const linhasAtuais = useMemo(() => {
    if (aba === "todas") return linhas;
    if (aba === "atrasada") return atrasadas;
    if (aba === "hoje") return deHoje;
    return daSemana;
  }, [aba, linhas, atrasadas, deHoje, daSemana]);

  const selecionada = useMemo(() => {
    const encontrada = linhasAtuais.find((item) => item.cliente.id === selecionadoId);
    return encontrada ?? linhasAtuais[0] ?? null;
  }, [linhasAtuais, selecionadoId]);

  const [idAnterior, setIdAnterior] = useState<string | null>(null);
  const idAtual = selecionada?.cliente.id ?? null;
  if (idAtual !== idAnterior) {
    setIdAnterior(idAtual);
    setIndiceMensagem(0);
    if (selecionada) {
      const prazo = produtosPorId.get(selecionada.lembrete.produtoId)?.prazoRecompraDias ?? 0;
      setTextoMensagem(
        gerarMensagem(0, {
          nome: selecionada.cliente.nome.split(" ")[0],
          produto: selecionada.lembrete.produtoNome,
          prazo,
        }),
      );
    } else {
      setTextoMensagem("");
    }
  }

  function gerarOutraVersao() {
    if (!selecionada) return;
    const prazo = produtosPorId.get(selecionada.lembrete.produtoId)?.prazoRecompraDias ?? 0;
    const proximoIndice = (indiceMensagem + 1) % totalVersoesMensagem();
    setIndiceMensagem(proximoIndice);
    setTextoMensagem(
      gerarMensagem(proximoIndice, {
        nome: selecionada.cliente.nome.split(" ")[0],
        produto: selecionada.lembrete.produtoNome,
        prazo,
      }),
    );
  }

  async function marcarAtendida() {
    if (!selecionada) return;
    await marcarLembreteAtendido(selecionada.lembrete.id);
    setLembretes((lista) => lista.filter((l) => l.id !== selecionada.lembrete.id));
    setSelecionadoId(null);
    setFolhaAberta(false);
  }

  function abrirMensagemMobile(id: string) {
    setSelecionadoId(id);
    setFolhaAberta(true);
  }

  function linhaRenderizada(item: Linha, indice: number) {
    const cor = corAvatar(indice);
    const diasCompra = diasEntre(hojeSaoPaulo(), item.lembrete.dataPedido);
    const diasLembrete = diasEntre(item.lembrete.dataLembrete, hojeSaoPaulo());
    const chip = coresChip(item.classe);
    const ehSelecionada = selecionada?.cliente.id === item.cliente.id;

    return (
      <div
        key={item.cliente.id}
        role="button"
        tabIndex={0}
        onClick={() => setSelecionadoId(item.cliente.id)}
        onKeyDown={(evento) => {
          if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            setSelecionadoId(item.cliente.id);
          }
        }}
        className={`flex flex-wrap items-center gap-3.5 rounded-[22px] border-2 p-3.5 text-left sm:flex-nowrap ${
          ehSelecionada ? "border-salvia bg-salvia-clara" : "border-transparent bg-creme"
        }`}
      >
        <span
          aria-hidden="true"
          style={
            ehSelecionada
              ? { backgroundColor: "var(--color-salvia)", color: "var(--color-creme)" }
              : { backgroundColor: cor.bg, color: cor.texto }
          }
          className="flex h-11.5 w-11.5 shrink-0 items-center justify-center rounded-full font-medium"
        >
          {iniciais(item.cliente.nome)}
        </span>
        <div className="min-w-0 flex-1 basis-45">
          <div className="truncate font-medium">{item.cliente.nome}</div>
          <div className="truncate text-sm text-texto-secundario">
            {item.lembrete.produtoNome}, comprou há {pluralizarDias(diasCompra)}
          </div>
        </div>
        <span
          style={{ backgroundColor: chip.bg, color: chip.cor }}
          className="shrink-0 rounded-full px-3 py-1 text-[13px] font-medium whitespace-nowrap"
        >
          {textoChip(item.classe, diasLembrete)}
        </span>
        <Button
          variante="contorno"
          onClick={(evento) => {
            evento.stopPropagation();
            setSelecionadoId(item.cliente.id);
          }}
          className="min-h-11 shrink-0 rounded-full px-4.5 text-[15px] font-medium"
        >
          Gerar mensagem
        </Button>
      </div>
    );
  }

  function linhaRenderizadaMobile(item: Linha, indice: number) {
    const cor = corAvatar(indice);
    const diasCompra = diasEntre(hojeSaoPaulo(), item.lembrete.dataPedido);
    const diasLembrete = diasEntre(item.lembrete.dataLembrete, hojeSaoPaulo());
    const ehHoje = item.classe === "hoje";
    const chip = coresChip(item.classe);

    return (
      <div
        key={item.cliente.id}
        className={`flex flex-col gap-3 rounded-[22px] p-3.5 ${
          ehHoje ? "border-2 border-salvia bg-salvia-clara" : "bg-creme"
        }`}
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            style={
              ehHoje
                ? { backgroundColor: "var(--color-salvia)", color: "var(--color-creme)" }
                : { backgroundColor: cor.bg, color: cor.texto }
            }
            className="flex h-11.5 w-11.5 shrink-0 items-center justify-center rounded-full font-medium"
          >
            {iniciais(item.cliente.nome)}
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate font-medium">{item.cliente.nome}</div>
            <div className="truncate text-sm text-texto-secundario">
              {item.lembrete.produtoNome}, comprou há {pluralizarDias(diasCompra)}
            </div>
          </div>
          <span
            style={{ backgroundColor: chip.bg, color: chip.cor }}
            className="shrink-0 rounded-full px-3 py-1 text-[13px] font-medium whitespace-nowrap"
          >
            {etiquetaCurtaMobile(item.classe, diasLembrete)}
          </span>
        </div>
        <Button
          variante={ehHoje ? "primario" : "contorno"}
          onClick={() => abrirMensagemMobile(item.cliente.id)}
          className="min-h-11.5 w-full justify-center gap-2 rounded-full text-[15px] font-medium whitespace-nowrap"
        >
          Gerar mensagem
          <IconeWhatsapp />
        </Button>
      </div>
    );
  }

  const cartoesResumo = [
    {
      aba: "atrasada" as Aba,
      rotulo: "Atrasadas",
      bg: "var(--color-argila)",
      corRotulo: "var(--color-argila-texto)",
      corNumero: "var(--color-argila-texto)",
      corFrase: "var(--color-argila-texto-suave)",
      numero: atrasadas.length,
      frase: atrasadas.length === 1 ? "cliente para recontatar" : "clientes para recontatar",
    },
    {
      aba: "hoje" as Aba,
      rotulo: "Para hoje",
      bg: "var(--color-salvia)",
      corRotulo: "var(--color-salvia-clara)",
      corNumero: "var(--color-creme)",
      corFrase: "var(--color-salvia-clara)",
      numero: deHoje.length,
      frase: deHoje.length === 1 ? "cliente para contatar hoje" : "clientes para contatar hoje",
    },
    {
      aba: "semana" as Aba,
      rotulo: "Nesta semana",
      bg: "var(--color-ocre)",
      corRotulo: "var(--color-ocre-texto)",
      corNumero: "var(--color-grafite)",
      corFrase: "var(--color-ocre-texto)",
      numero: daSemana.length,
      frase: daSemana.length === 1 ? "cliente nos próximos dias" : "clientes nos próximos dias",
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Cabeçalho: desktop (a partir de 768px) */}
      <div className="hidden flex-wrap items-end justify-between gap-4 px-3 pt-2 pb-1 md:flex">
        <div className="flex flex-col gap-3">
          <span className="self-start rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
            Área da consultora
          </span>
          <h1 className="m-0 font-titulo text-6xl leading-none font-normal tracking-tight text-salvia">
            Painel da semana
          </h1>
        </div>
        <Button
          href="/painel/pedidos/novo"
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
          Novo pedido
        </Button>
      </div>

      {/* Cabeçalho: mobile (abaixo de 768px) */}
      <div className="flex flex-col gap-3 px-1 pt-1 pb-1 md:hidden">
        <span className="self-start rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
          Área da consultora
        </span>
        <h1 className="m-0 font-titulo text-[42px] leading-[1.02] font-normal tracking-[-0.025em] text-salvia">
          Painel da semana
        </h1>
        <Button
          href="/painel/pedidos/novo"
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
          Novo pedido
        </Button>
      </div>

      {carregando ? (
        <div className="flex flex-col gap-5">
          <div className="h-47.5 animate-pulse rounded-[40px] bg-salvia-clara" />
          <div className="h-75 animate-pulse rounded-[36px] border border-borda bg-white" />
        </div>
      ) : erro ? (
        <div className="flex flex-col items-start gap-4 rounded-[36px] border border-borda bg-white p-9">
          <p className="m-0 text-foreground">Não foi possível carregar. Tente de novo.</p>
          <Button onClick={carregar} className="min-h-12 rounded-full px-6 font-medium">
            Tentar de novo
          </Button>
        </div>
      ) : (
        <>
          {/* Resumo: desktop */}
          <section aria-label="Resumo" className="hidden rounded-[40px] bg-salvia-clara p-6 md:block">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {cartoesResumo.map((card) => (
                <button
                  key={card.aba}
                  type="button"
                  onClick={() => setAba(card.aba)}
                  style={{ backgroundColor: card.bg }}
                  className="flex min-h-47.5 flex-col justify-between rounded-[28px] px-7 py-6.5 text-left"
                >
                  <div className="flex items-center justify-between">
                    <span
                      style={{ color: card.corRotulo }}
                      className="text-xs font-medium tracking-[0.08em] uppercase"
                    >
                      {card.rotulo}
                    </span>
                    <span className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-creme text-salvia">
                      <IconeSeta />
                    </span>
                  </div>
                  <div>
                    <div
                      style={{ color: card.corNumero }}
                      className="font-titulo text-[88px] leading-[0.95]"
                    >
                      {card.numero}
                    </div>
                    <div style={{ color: card.corFrase }} className="mt-1.5 text-[15px]">
                      {card.frase}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Resumo: mobile */}
          <section
            aria-label="Resumo"
            className="grid grid-cols-2 gap-2 rounded-4xl bg-salvia-clara p-2.5 md:hidden"
          >
            {cartoesResumo.slice(0, 2).map((card) => (
              <button
                key={card.aba}
                type="button"
                onClick={() => setAba(card.aba)}
                style={{ backgroundColor: card.bg }}
                className="flex min-h-37.5 flex-col justify-between gap-2.5 rounded-3xl p-4 text-left"
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{ color: card.corRotulo }}
                    className="text-[11px] font-medium tracking-[0.08em] uppercase"
                  >
                    {card.rotulo}
                  </span>
                  <span className="flex h-7.5 w-7.5 items-center justify-center rounded-full bg-creme text-salvia">
                    <IconeSeta />
                  </span>
                </div>
                <div>
                  <div style={{ color: card.corNumero }} className="font-titulo text-[56px] leading-[0.95]">
                    {card.numero}
                  </div>
                  <div style={{ color: card.corFrase }} className="mt-1 text-sm leading-tight">
                    {card.frase}
                  </div>
                </div>
              </button>
            ))}
            {(() => {
              const card = cartoesResumo[2];
              return (
                <button
                  type="button"
                  onClick={() => setAba(card.aba)}
                  style={{ backgroundColor: card.bg }}
                  className="col-span-2 flex flex-col justify-between gap-2.5 rounded-3xl p-4 text-left"
                >
                  <div className="flex items-center justify-between">
                    <span
                      style={{ color: card.corRotulo }}
                      className="text-[11px] font-medium tracking-[0.08em] uppercase"
                    >
                      {card.rotulo}
                    </span>
                    <span className="flex h-7.5 w-7.5 items-center justify-center rounded-full bg-creme text-salvia">
                      <IconeSeta />
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div style={{ color: card.corNumero }} className="font-titulo text-[56px] leading-[0.95]">
                      {card.numero}
                    </div>
                    <div style={{ color: card.corFrase }} className="text-sm leading-tight">
                      {card.frase}
                    </div>
                  </div>
                </button>
              );
            })()}
          </section>

          {linhas.length === 0 ? (
            <div className="flex flex-col items-start gap-2 rounded-[36px] border border-borda bg-white p-9">
              <p className="m-0 text-foreground">Ninguém para contatar nesta semana.</p>
            </div>
          ) : (
            <>
              {/* Quem contatar + mensagem: desktop */}
              <div className="hidden flex-wrap items-start gap-5 md:flex">
                <section
                  aria-label="Quem contatar"
                  className="flex min-w-0 flex-1 basis-140 flex-col gap-3 rounded-[36px] border border-borda bg-white p-7"
                >
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="m-0 font-titulo text-[34px] leading-none font-normal tracking-[-0.01em] text-salvia">
                      Quem contatar
                    </h2>
                    <div className="flex flex-wrap gap-1.5">
                      {ABAS.map(([valor, rotulo]) => (
                        <button
                          key={valor}
                          type="button"
                          onClick={() => setAba(valor)}
                          className={`min-h-11 rounded-full px-4 text-sm md:min-h-10 ${
                            aba === valor ? "bg-salvia font-medium text-creme" : "bg-transparent text-salvia"
                          }`}
                        >
                          {rotulo}
                        </button>
                      ))}
                    </div>
                  </div>

                  {aba === "todas" ? (
                    <>
                      {atrasadas.length > 0 && (
                        <div className="flex flex-col gap-2.5">
                          <span className="mt-1 text-xs font-medium tracking-[0.08em] text-terracota-texto uppercase">
                            Atrasadas
                          </span>
                          {atrasadas.map((item, indice) => linhaRenderizada(item, indice))}
                        </div>
                      )}
                      {deHoje.length > 0 && (
                        <div className="flex flex-col gap-2.5">
                          <span className="mt-1 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
                            Hoje
                          </span>
                          {deHoje.map((item, indice) => linhaRenderizada(item, indice))}
                        </div>
                      )}
                      {daSemana.length > 0 && (
                        <div className="flex flex-col gap-2.5">
                          <span className="mt-1 text-xs font-medium tracking-[0.08em] text-ocre-texto uppercase">
                            Nesta semana
                          </span>
                          {daSemana.map((item, indice) => linhaRenderizada(item, indice))}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex flex-col gap-2.5">
                      {linhasAtuais.map((item, indice) => linhaRenderizada(item, indice))}
                    </div>
                  )}
                </section>

                {selecionada && (
                  <aside
                    aria-label="Mensagem sugerida"
                    className="rolagem-escura flex min-w-0 flex-1 basis-85 flex-col gap-5 rounded-[36px] bg-salvia p-8 text-creme lg:max-w-105"
                  >
                    <span className="self-start rounded-full border border-salvia-clara px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
                      Mensagem sugerida
                    </span>
                    <h2 className="m-0 font-titulo text-[40px] leading-[1.05] font-normal tracking-tight">
                      Mensagem para a {selecionada.cliente.nome.split(" ")[0]}
                    </h2>

                    <div className="flex items-center gap-3 rounded-[20px] bg-salvia-suave p-2.5">
                      <span className="h-13 w-13 shrink-0 overflow-hidden rounded-[14px]">
                        <Foto
                          nome={buscarImagemProduto(selecionada.lembrete.produtoNome)}
                          alt={selecionada.lembrete.produtoNome}
                          sizes="52px"
                          className="h-full w-full"
                        />
                      </span>
                      <div className="leading-tight">
                        <div className="font-medium">{selecionada.lembrete.produtoNome}</div>
                        <div className="text-sm text-salvia-clara">
                          Comprou há {pluralizarDias(diasEntre(hojeSaoPaulo(), selecionada.lembrete.dataPedido))}
                        </div>
                      </div>
                    </div>

                    <label className="flex flex-col gap-2 text-[15px] font-medium">
                      Texto da mensagem
                      <textarea
                        value={textoMensagem}
                        onChange={(evento) => setTextoMensagem(evento.target.value)}
                        rows={6}
                        className="rounded-[18px] bg-creme px-4.5 py-4 text-base text-foreground"
                      />
                    </label>

                    <Button
                      href={`https://wa.me/55${numeroWhatsapp(selecionada.cliente.whatsapp)}?text=${encodeURIComponent(textoMensagem)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      variante="claro"
                      className="min-h-13 justify-center gap-2 rounded-full font-medium"
                    >
                      Abrir no WhatsApp
                      <IconeSeta />
                    </Button>
                    <Button
                      onClick={gerarOutraVersao}
                      variante="contorno"
                      className="min-h-12 justify-center rounded-full border-salvia-clara font-medium text-creme"
                    >
                      Gerar outra versão
                    </Button>
                    <p className="m-0 text-sm text-salvia-clara">
                      Revise o texto antes de enviar. A decisão é sempre sua.
                    </p>
                    <button
                      type="button"
                      onClick={marcarAtendida}
                      className="self-center text-[15px] text-salvia-clara"
                    >
                      Marcar como atendida
                    </button>
                  </aside>
                )}
              </div>

              {/* Quem contatar: mobile */}
              <section
                aria-label="Quem contatar"
                className="flex flex-col gap-3 rounded-4xl border border-borda bg-white p-3.5 md:hidden"
              >
                <h2 className="m-0 font-titulo text-[30px] leading-[1.08] font-normal tracking-[-0.02em] text-salvia">
                  Quem contatar
                </h2>
                <div role="tablist" className="flex gap-1">
                  {ABAS.map(([valor, rotulo]) => (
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

                {aba === "todas" ? (
                  <>
                    {atrasadas.length > 0 && (
                      <div className="flex flex-col gap-2.5">
                        <span className="mt-1 text-xs font-medium tracking-[0.08em] text-terracota-texto uppercase">
                          Atrasadas
                        </span>
                        {atrasadas.map((item, indice) => linhaRenderizadaMobile(item, indice))}
                      </div>
                    )}
                    {deHoje.length > 0 && (
                      <div className="flex flex-col gap-2.5">
                        <span className="mt-1 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
                          Hoje
                        </span>
                        {deHoje.map((item, indice) => linhaRenderizadaMobile(item, indice))}
                      </div>
                    )}
                    {daSemana.length > 0 && (
                      <div className="flex flex-col gap-2.5">
                        <span className="mt-1 text-xs font-medium tracking-[0.08em] text-ocre-texto uppercase">
                          Nesta semana
                        </span>
                        {daSemana.map((item, indice) => linhaRenderizadaMobile(item, indice))}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    {linhasAtuais.map((item, indice) => linhaRenderizadaMobile(item, indice))}
                  </div>
                )}
              </section>

              {/* Mensagem sugerida: folha mobile */}
              {selecionada && folhaAberta && (
                <div className="md:hidden">
                  <div
                    className="fixed inset-0 z-40 bg-[rgba(31,42,36,.5)]"
                    onClick={() => setFolhaAberta(false)}
                  />
                  <div
                    role="dialog"
                    aria-label={`Mensagem para a ${selecionada.cliente.nome.split(" ")[0]}`}
                    onClick={(evento) => evento.stopPropagation()}
                    className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85vh] flex-col gap-3.5 overflow-y-auto rounded-t-4xl bg-creme p-4 pb-[calc(16px+env(safe-area-inset-bottom))]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.25 w-11 self-center rounded-full bg-borda-campo"
                    />
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-col gap-2.5">
                        <span className="self-start rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
                          Mensagem sugerida
                        </span>
                        <h2 className="m-0 font-titulo text-[32px] leading-[1.08] font-normal tracking-[-0.02em] text-salvia">
                          Para a {selecionada.cliente.nome.split(" ")[0]}
                        </h2>
                      </div>
                      <button
                        type="button"
                        aria-label="Fechar"
                        onClick={() => setFolhaAberta(false)}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-1.5 border-borda-campo"
                      >
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          className="text-salvia"
                        >
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                    </div>

                    <div className="flex items-center gap-3 rounded-[20px] bg-argila p-2.5">
                      <span className="h-13 w-13 shrink-0 overflow-hidden rounded-[14px]">
                        <Foto
                          nome={buscarImagemProduto(selecionada.lembrete.produtoNome)}
                          alt={selecionada.lembrete.produtoNome}
                          sizes="52px"
                          className="h-full w-full"
                        />
                      </span>
                      <div className="leading-tight">
                        <div className="font-medium">{selecionada.lembrete.produtoNome}</div>
                        <div className="text-sm" style={{ color: "var(--color-argila-texto)" }}>
                          Comprou há {pluralizarDias(diasEntre(hojeSaoPaulo(), selecionada.lembrete.dataPedido))}
                        </div>
                      </div>
                    </div>

                    <textarea
                      value={textoMensagem}
                      onChange={(evento) => setTextoMensagem(evento.target.value)}
                      rows={5}
                      className="min-h-35 rounded-[20px] border-1.5 border-borda-campo bg-white px-4 py-3.5 text-base text-foreground"
                    />

                    <Button
                      href={`https://wa.me/55${numeroWhatsapp(selecionada.cliente.whatsapp)}?text=${encodeURIComponent(textoMensagem)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-13 w-full justify-center gap-2 rounded-full font-medium"
                    >
                      Abrir no WhatsApp
                      <IconeWhatsapp />
                    </Button>
                    <Button
                      onClick={gerarOutraVersao}
                      variante="contorno"
                      className="min-h-13 w-full justify-center rounded-full font-medium"
                    >
                      Gerar outra versão
                    </Button>
                    <button
                      type="button"
                      onClick={marcarAtendida}
                      className="min-h-11 self-center text-[15px] text-salvia"
                    >
                      Marcar como atendida
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
