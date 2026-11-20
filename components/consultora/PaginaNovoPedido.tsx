"use client";

import { Suspense, useEffect, useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Button from "@/components/Button";
import Foto from "@/components/Foto";
import SeletorBusca from "@/components/ui/SeletorBusca";
import CampoData from "@/components/ui/CampoData";
import { produtosVitrine } from "@/lib/vitrine";
import { criarPedido, listarClientes, listarProdutos } from "@/lib/firestore";
import {
  calcularDataLembrete,
  formatarDataLonga,
  hojeSaoPaulo,
  pluralizarDias,
} from "@/lib/datas";
import type { Cliente, Produto } from "@/types";

function formatarPreco(preco: number): string {
  const [parteInteira, parteDecimal] = preco.toFixed(2).split(".");
  const milhares = parteInteira.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `R$ ${milhares},${parteDecimal}`;
}

function buscarImagemProduto(nomeProduto: string): string {
  const encontrado = produtosVitrine.find((item) => item.nome === nomeProduto);
  return encontrado?.imagem ?? "modelo-principal.png";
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

function IconeVoltar() {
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
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export default function PaginaNovoPedido() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-creme" />}>
      <NovoPedidoConteudo />
    </Suspense>
  );
}

function NovoPedidoConteudo() {
  const searchParams = useSearchParams();

  const [clientes, setClientes] = useState<Cliente[] | null>(null);
  const [produtos, setProdutos] = useState<Produto[] | null>(null);
  const [clienteId, setClienteId] = useState(searchParams.get("clienteId") ?? "");
  const [produtoId, setProdutoId] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [dataPedido, setDataPedido] = useState(() => hojeSaoPaulo());
  const [erros, setErros] = useState<Record<string, string>>({});
  const [salvando, setSalvando] = useState(false);
  const [erroSalvar, setErroSalvar] = useState<string | null>(null);
  const [pedidoSalvo, setPedidoSalvo] = useState<{
    nome: string;
    dataLembrete: string;
  } | null>(null);

  useEffect(() => {
    listarClientes().then((lista) =>
      setClientes(lista.filter((cliente) => cliente.status === "ativa")),
    );
    listarProdutos().then((lista) =>
      setProdutos(lista.filter((produto) => produto.ativo)),
    );
  }, []);

  const clienteSelecionado = useMemo(
    () => clientes?.find((cliente) => cliente.id === clienteId) ?? null,
    [clientes, clienteId],
  );
  const produtoSelecionado = useMemo(
    () => produtos?.find((produto) => produto.id === produtoId) ?? null,
    [produtos, produtoId],
  );

  const dataLembrete = useMemo(() => {
    if (!produtoSelecionado || !dataPedido) return null;
    return calcularDataLembrete(dataPedido, produtoSelecionado.prazoRecompraDias);
  }, [produtoSelecionado, dataPedido]);

  async function salvar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const novosErros: Record<string, string> = {};
    if (!clienteSelecionado) novosErros.clienteId = "Escolha a cliente";
    if (!produtoSelecionado) novosErros.produtoId = "Escolha o produto";
    if (quantidade < 1) {
      novosErros.quantidade = "A quantidade precisa ser 1 ou mais";
    }
    if (dataPedido > hojeSaoPaulo()) {
      novosErros.dataPedido = "A data não pode ser no futuro";
    }

    setErros(novosErros);
    if (Object.keys(novosErros).length > 0 || !clienteSelecionado || !produtoSelecionado) {
      return;
    }

    setSalvando(true);
    setErroSalvar(null);

    try {
      await criarPedido({
        clienteId: clienteSelecionado.id,
        clienteNome: clienteSelecionado.nome,
        produtoId: produtoSelecionado.id,
        produtoNome: produtoSelecionado.nome,
        quantidade,
        dataPedido,
        prazoRecompraDias: produtoSelecionado.prazoRecompraDias,
      });

      setPedidoSalvo({
        nome: clienteSelecionado.nome.split(" ")[0],
        dataLembrete: calcularDataLembrete(
          dataPedido,
          produtoSelecionado.prazoRecompraDias,
        ),
      });
    } catch {
      setErroSalvar("Não foi possível salvar. Tente de novo.");
    } finally {
      setSalvando(false);
    }
  }

  function registrarOutro() {
    setPedidoSalvo(null);
    setClienteId("");
    setProdutoId("");
    setQuantidade(1);
    setDataPedido(hojeSaoPaulo());
    setErros({});
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Cabeçalho: desktop (a partir de 768px) */}
      <div className="hidden flex-wrap items-end justify-between gap-4 px-3 pt-2 pb-1 md:flex">
        <div className="flex flex-col gap-3">
          <span className="self-start rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
            Pedidos
          </span>
          <h1 className="m-0 font-titulo text-6xl leading-none font-normal tracking-tight text-salvia">
            Novo pedido
          </h1>
        </div>
        <Button href="/painel" variante="contorno" className="min-h-12 gap-2 rounded-full px-6 font-medium">
          <IconeVoltar />
          Voltar ao painel
        </Button>
      </div>

      {/* Cabeçalho: mobile (abaixo de 768px) */}
      <div className="flex flex-col gap-3 px-1 pt-1 pb-1 md:hidden">
        <span className="self-start rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
          Pedidos
        </span>
        <h1 className="m-0 font-titulo text-[42px] leading-[1.02] font-normal tracking-tight text-salvia">
          Novo pedido
        </h1>
      </div>

      {clientes === null || produtos === null ? (
        <p className="px-3 text-texto-secundario">Carregando...</p>
      ) : clientes.length === 0 ? (
        <div className="flex flex-col items-start gap-4 rounded-[36px] border border-borda bg-white p-9">
          <p className="m-0 text-foreground">Nenhuma cliente cadastrada ainda</p>
          <Button href="/painel/clientes" className="min-h-12 rounded-full px-6 font-medium">
            Ver clientes
          </Button>
        </div>
      ) : (
        <>
          {/* Conteúdo: desktop */}
          <div className="hidden flex-wrap items-start gap-5 md:flex">
            {pedidoSalvo ? (
              <div className="flex min-w-0 flex-1 basis-140 flex-col gap-6 rounded-[36px] border border-borda bg-white p-9">
                <h2 className="m-0 font-titulo text-3xl font-normal text-salvia">
                  Pedido salvo
                </h2>
                <p className="m-0 text-foreground">
                  Pedido salvo. {pedidoSalvo.nome} aparece no painel em{" "}
                  {formatarDataLonga(pedidoSalvo.dataLembrete)}.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={registrarOutro}
                    className="min-h-13.5 rounded-full px-9 font-medium"
                  >
                    Registrar outro pedido
                  </Button>
                  <Button
                    href="/painel/clientes"
                    variante="contorno"
                    className="min-h-13.5 rounded-full px-9 font-medium"
                  >
                    Ver clientes
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={salvar}
                className="flex min-w-0 flex-1 basis-140 flex-col gap-8 rounded-[36px] border border-borda bg-white p-9"
              >
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-salvia font-medium text-creme">
                      1
                    </span>
                    <h2 className="m-0 font-titulo text-[26px] font-medium text-salvia">
                      Cliente
                    </h2>
                  </div>
                  <label className="flex flex-col gap-1.5 text-[15px] font-medium" htmlFor="cliente">
                    Quem fez o pedido
                    <SeletorBusca
                      id="cliente"
                      aria-label="Quem fez o pedido"
                      valor={clienteId}
                      onChange={setClienteId}
                      opcoes={clientes.map((cliente) => ({
                        valor: cliente.id,
                        rotulo: cliente.nome,
                        detalhe: formatarWhatsapp(cliente.whatsapp),
                      }))}
                    />
                  </label>
                  {erros.clienteId && (
                    <span className="text-sm text-terracota-texto">{erros.clienteId}</span>
                  )}
                </div>

                <fieldset className="m-0 flex min-w-0 flex-col gap-3.5 border-0 p-0">
                  <legend className="m-0 mb-3.5 flex items-center gap-3 p-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-salvia font-medium text-creme">
                      2
                    </span>
                    <span className="font-titulo text-[26px] font-medium text-salvia">
                      Produto
                    </span>
                  </legend>
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {produtos.map((produto) => {
                      const selecionado = produtoId === produto.id;
                      return (
                        <label
                          key={produto.id}
                          className={`relative flex cursor-pointer flex-col gap-2.5 rounded-3xl p-3.5 ${
                            selecionado
                              ? "border-2 border-salvia bg-salvia-clara"
                              : "border-[1.5px] border-borda bg-white"
                          }`}
                        >
                          <input
                            type="radio"
                            name="produto"
                            value={produto.id}
                            checked={selecionado}
                            onChange={(evento) => setProdutoId(evento.target.value)}
                            style={{ width: 22, height: 22 }}
                            className="absolute top-3.5 right-3.5 z-10 shadow-[0_1px_4px_rgba(31,42,36,0.2)]"
                          />
                          <span className="h-30 overflow-hidden rounded-2xl">
                            <Foto
                              nome={buscarImagemProduto(produto.nome)}
                              alt={produto.nome}
                              sizes="200px"
                              className="h-full w-full"
                            />
                          </span>
                          <span className="font-titulo text-lg leading-[1.2] font-medium">
                            {produto.nome}
                          </span>
                          <span className="text-[13px] text-texto-secundario">
                            Recompra em {pluralizarDias(produto.prazoRecompraDias)}
                          </span>
                          <span className="font-medium">{formatarPreco(produto.preco)}</span>
                        </label>
                      );
                    })}
                  </div>
                  {erros.produtoId && (
                    <span className="text-sm text-terracota-texto">{erros.produtoId}</span>
                  )}
                </fieldset>

                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-salvia font-medium text-creme">
                      3
                    </span>
                    <h2 className="m-0 font-titulo text-[26px] font-medium text-salvia">
                      Detalhes
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-5">
                    <div className="flex flex-1 basis-40 flex-col gap-1.5">
                      <label className="flex flex-col gap-1.5 text-[15px] font-medium" htmlFor="quantidade">
                        Quantidade
                        <input
                          id="quantidade"
                          type="number"
                          min={1}
                          value={quantidade}
                          onChange={(evento) => setQuantidade(Number(evento.target.value))}
                          className="h-13.5 rounded-2xl border-[1.5px] border-borda-campo bg-creme px-4 text-base text-foreground"
                        />
                      </label>
                      {erros.quantidade && (
                        <span className="text-sm text-terracota-texto">{erros.quantidade}</span>
                      )}
                    </div>
                    <div className="flex flex-1 basis-50 flex-col gap-1.5">
                      <label className="flex flex-col gap-1.5 text-[15px] font-medium" htmlFor="dataPedido">
                        Data do pedido
                        <CampoData
                          id="dataPedido"
                          aria-label="Data do pedido"
                          valor={dataPedido}
                          onChange={setDataPedido}
                          max={hojeSaoPaulo()}
                        />
                      </label>
                      {erros.dataPedido && (
                        <span className="text-sm text-terracota-texto">{erros.dataPedido}</span>
                      )}
                    </div>
                  </div>
                </div>

                {erroSalvar && (
                  <p className="m-0 rounded-[20px] bg-argila px-4.5 py-3 text-sm text-terracota-texto">
                    {erroSalvar}
                  </p>
                )}

                <div className="flex flex-wrap gap-3">
                  <Button
                    type="submit"
                    disabled={salvando}
                    className="min-h-13.5 rounded-full px-9 font-medium"
                  >
                    {salvando ? "Salvando..." : "Salvar pedido"}
                  </Button>
                  <Button
                    href="/painel"
                    variante="contorno"
                    className="min-h-13.5 rounded-full px-9 font-medium"
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            )}

            <div className="flex min-w-0 flex-1 basis-85 flex-col gap-5">
              <aside
                aria-label="Lembrete de recompra"
                className="flex flex-col gap-5 rounded-[36px] bg-salvia p-8 text-creme"
              >
                <span className="self-start rounded-full border border-salvia-clara px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
                  Lembrete de recompra
                </span>
                <div>
                  <div className="font-titulo text-[96px] leading-[0.95] tracking-[-0.03em]">
                    {produtoSelecionado ? pluralizarDias(produtoSelecionado.prazoRecompraDias) : "—"}
                  </div>
                  <div className="mt-1.5 text-[15px] text-salvia-clara">
                    prazo do produto escolhido
                  </div>
                </div>
                <div className="border-t border-salvia-media pt-4.5">
                  <div className="text-sm text-salvia-clara">
                    A {clienteSelecionado ? clienteSelecionado.nome.split(" ")[0] : "cliente"}{" "}
                    aparece no painel em
                  </div>
                  <div className="mt-1 font-titulo text-[30px] leading-[1.15]">
                    {dataLembrete ? formatarDataLonga(dataLembrete) : "—"}
                  </div>
                </div>
                <span className="self-start rounded-full bg-terracota px-4 py-2 text-sm font-medium text-foreground">
                  Criado sozinho ao salvar
                </span>
              </aside>

              <aside
                aria-label="Resumo do pedido"
                className="flex flex-col gap-3.5 rounded-[36px] bg-ocre px-8 py-7"
              >
                <h2 className="m-0 font-titulo text-[26px] font-medium text-foreground">
                  Resumo do pedido
                </h2>
                <div className="flex justify-between gap-3 text-[15px] text-ocre-texto">
                  <span>Cliente</span>
                  <span className="font-medium text-foreground">
                    {clienteSelecionado?.nome ?? "—"}
                  </span>
                </div>
                <div className="flex justify-between gap-3 text-[15px] text-ocre-texto">
                  <span>Produto</span>
                  <span className="text-right font-medium text-foreground">
                    {produtoSelecionado?.nome ?? "—"}
                  </span>
                </div>
                <div className="flex justify-between gap-3 text-[15px] text-ocre-texto">
                  <span>Quantidade</span>
                  <span className="font-medium text-foreground">{quantidade}</span>
                </div>
                <div className="flex items-baseline justify-between gap-3 border-t border-ocre-borda pt-3.5">
                  <span className="text-[15px] text-ocre-texto">Total</span>
                  <span className="font-titulo text-4xl text-foreground">
                    {formatarPreco((produtoSelecionado?.preco ?? 0) * quantidade)}
                  </span>
                </div>
              </aside>
            </div>
          </div>

          {/* Conteúdo: mobile */}
          <div className="md:hidden">
            {pedidoSalvo ? (
              <div className="flex flex-col gap-6 rounded-4xl border border-borda bg-white p-4.5">
                <h2 className="m-0 font-titulo text-3xl font-normal text-salvia">
                  Pedido salvo
                </h2>
                <p className="m-0 text-foreground">
                  Pedido salvo. {pedidoSalvo.nome} aparece no painel em{" "}
                  {formatarDataLonga(pedidoSalvo.dataLembrete)}.
                </p>
                <div className="flex flex-col gap-3">
                  <Button
                    onClick={registrarOutro}
                    className="min-h-13.5 w-full justify-center rounded-full px-9 font-medium"
                  >
                    Registrar outro pedido
                  </Button>
                  <Button
                    href="/painel/clientes"
                    variante="contorno"
                    className="min-h-12 w-full justify-center rounded-full px-9 font-medium"
                  >
                    Ver clientes
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={salvar} className="flex flex-col gap-3.5">
                <section className="flex flex-col gap-4 rounded-4xl border border-borda bg-white p-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-salvia font-medium text-creme">
                      1
                    </span>
                    <h2 className="m-0 font-titulo text-[26px] font-medium text-salvia">
                      Cliente
                    </h2>
                  </div>
                  <label className="flex flex-col gap-1.5 text-[15px] font-medium" htmlFor="cliente-mobile">
                    Quem fez o pedido
                    <SeletorBusca
                      id="cliente-mobile"
                      aria-label="Quem fez o pedido"
                      valor={clienteId}
                      onChange={setClienteId}
                      opcoes={clientes.map((cliente) => ({
                        valor: cliente.id,
                        rotulo: cliente.nome,
                        detalhe: formatarWhatsapp(cliente.whatsapp),
                      }))}
                    />
                  </label>
                  {erros.clienteId && (
                    <span className="text-sm text-terracota-texto">{erros.clienteId}</span>
                  )}
                </section>

                <div className="flex flex-col gap-4 rounded-4xl border border-borda bg-white p-3.5">
                <fieldset className="m-0 flex min-w-0 flex-col gap-4 border-0 p-0">
                  <legend className="m-0 mb-0 flex items-center gap-3 p-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-salvia font-medium text-creme">
                      2
                    </span>
                    <span className="font-titulo text-[26px] font-medium text-salvia">
                      Produto
                    </span>
                  </legend>
                  <div className="grid grid-cols-2 gap-2.5">
                    {produtos.map((produto) => {
                      const selecionado = produtoId === produto.id;
                      return (
                        <label
                          key={produto.id}
                          className={`relative flex cursor-pointer flex-col gap-2 rounded-[22px] p-3 ${
                            selecionado
                              ? "border-2 border-salvia bg-salvia-clara"
                              : "border-[1.5px] border-borda bg-white"
                          }`}
                        >
                          <input
                            type="radio"
                            name="produto-mobile"
                            value={produto.id}
                            checked={selecionado}
                            onChange={(evento) => setProdutoId(evento.target.value)}
                            style={{ width: 22, height: 22 }}
                            className="absolute top-3 right-3 z-10 shadow-[0_1px_4px_rgba(31,42,36,0.2)]"
                          />
                          <span className="h-24 overflow-hidden rounded-2xl">
                            <Foto
                              nome={buscarImagemProduto(produto.nome)}
                              alt={produto.nome}
                              sizes="160px"
                              className="h-full w-full"
                            />
                          </span>
                          <span className="font-titulo text-[17px] leading-[1.2] font-medium">
                            {produto.nome}
                          </span>
                          <span className="text-[13px] text-texto-secundario">
                            Recompra em {pluralizarDias(produto.prazoRecompraDias)}
                          </span>
                          <span className="font-medium">{formatarPreco(produto.preco)}</span>
                        </label>
                      );
                    })}
                  </div>
                  {erros.produtoId && (
                    <span className="text-sm text-terracota-texto">{erros.produtoId}</span>
                  )}
                </fieldset>
                </div>

                <section className="flex flex-col gap-4 rounded-4xl border border-borda bg-white p-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-salvia font-medium text-creme">
                      3
                    </span>
                    <h2 className="m-0 font-titulo text-[26px] font-medium text-salvia">
                      Detalhes
                    </h2>
                  </div>
                  <div className="flex flex-col gap-3.5">
                    <label className="flex flex-col gap-1.5 text-[15px] font-medium" htmlFor="quantidade-mobile">
                      Quantidade
                      <input
                        id="quantidade-mobile"
                        type="number"
                        min={1}
                        value={quantidade}
                        onChange={(evento) => setQuantidade(Number(evento.target.value))}
                        className="h-13.5 rounded-2xl border-[1.5px] border-borda-campo bg-creme px-4 text-base text-foreground"
                      />
                    </label>
                    {erros.quantidade && (
                      <span className="text-sm text-terracota-texto">{erros.quantidade}</span>
                    )}
                    <label className="flex flex-col gap-1.5 text-[15px] font-medium" htmlFor="dataPedido-mobile">
                      Data do pedido
                      <CampoData
                        id="dataPedido-mobile"
                        aria-label="Data do pedido"
                        valor={dataPedido}
                        onChange={setDataPedido}
                        max={hojeSaoPaulo()}
                      />
                    </label>
                    {erros.dataPedido && (
                      <span className="text-sm text-terracota-texto">{erros.dataPedido}</span>
                    )}
                  </div>
                </section>

                <aside
                  aria-label="Lembrete de recompra"
                  className="flex flex-col gap-4 rounded-4xl bg-salvia p-4.5 text-creme"
                >
                  <span className="self-start rounded-full border border-salvia-clara px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
                    Lembrete de recompra
                  </span>
                  <div>
                    <div className="font-titulo text-[72px] leading-[0.95] tracking-[-0.03em]">
                      {produtoSelecionado ? pluralizarDias(produtoSelecionado.prazoRecompraDias) : "—"}
                    </div>
                    <div className="mt-1.5 text-[15px] text-salvia-clara">
                      prazo do produto escolhido
                    </div>
                  </div>
                  <div className="border-t border-salvia-media pt-3.5">
                    <div className="text-sm text-salvia-clara">
                      A {clienteSelecionado ? clienteSelecionado.nome.split(" ")[0] : "cliente"}{" "}
                      aparece no painel em
                    </div>
                    <div className="mt-1 font-titulo text-[28px] leading-[1.15]">
                      {dataLembrete ? formatarDataLonga(dataLembrete) : "—"}
                    </div>
                  </div>
                  <span className="self-start rounded-full bg-terracota px-4 py-2 text-sm font-medium text-foreground">
                    Criado sozinho ao salvar
                  </span>
                </aside>

                <aside
                  aria-label="Resumo do pedido"
                  className="flex flex-col gap-3 rounded-4xl bg-ocre p-4.5"
                >
                  <h2 className="m-0 font-titulo text-[26px] font-medium text-foreground">
                    Resumo do pedido
                  </h2>
                  <div className="flex justify-between gap-3 text-[15px] text-ocre-texto">
                    <span>Cliente</span>
                    <span className="font-medium text-foreground">
                      {clienteSelecionado?.nome ?? "—"}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 text-[15px] text-ocre-texto">
                    <span>Produto</span>
                    <span className="text-right font-medium text-foreground">
                      {produtoSelecionado?.nome ?? "—"}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 text-[15px] text-ocre-texto">
                    <span>Quantidade</span>
                    <span className="font-medium text-foreground">{quantidade}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-t border-ocre-borda pt-3">
                    <span className="text-[15px] text-ocre-texto">Total</span>
                    <span className="font-titulo text-[34px] text-foreground">
                      {formatarPreco((produtoSelecionado?.preco ?? 0) * quantidade)}
                    </span>
                  </div>
                </aside>

                {erroSalvar && (
                  <p className="m-0 rounded-[20px] bg-argila px-4.5 py-3 text-sm text-terracota-texto">
                    {erroSalvar}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={salvando}
                  className="min-h-13.5 w-full justify-center rounded-full px-9 font-medium"
                >
                  {salvando ? "Salvando..." : "Salvar pedido"}
                </Button>
                <Button
                  href="/painel"
                  variante="contorno"
                  className="min-h-12 w-full justify-center rounded-full px-9 font-medium"
                >
                  Cancelar
                </Button>
              </form>
            )}
          </div>
        </>
      )}
    </div>
  );
}
