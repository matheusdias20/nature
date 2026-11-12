import type { Cliente, Pedido, Produto } from "@/types";
import { hoje, somarDias } from "@/lib/lembretes";

export const produtos: Produto[] = [
  {
    id: "p1",
    nome: "Creme Facial Calêndula",
    preco: 69.9,
    prazoRecompraDias: 45,
    ativo: true,
  },
  {
    id: "p2",
    nome: "Sérum de Camomila",
    preco: 79.9,
    prazoRecompraDias: 45,
    ativo: true,
  },
  {
    id: "p3",
    nome: "Hidratante Corporal Karité",
    preco: 54.9,
    prazoRecompraDias: 60,
    ativo: true,
  },
  {
    id: "p4",
    nome: "Sabonete de Aveia",
    preco: 24.9,
    prazoRecompraDias: 30,
    ativo: true,
  },
  {
    id: "p5",
    nome: "Óleo de Amêndoas",
    preco: 49.9,
    prazoRecompraDias: 45,
    ativo: true,
  },
];

export const clientes: Cliente[] = [
  {
    id: "c1",
    nome: "Sônia Matos",
    whatsapp: "+55 11 98111-2201",
    observacoes: "",
    origem: "rose",
    status: "ativa",
    consentimentoLgpd: true,
    criadoEm: "2026-06-10",
  },
  {
    id: "c2",
    nome: "Marina Costa",
    whatsapp: "+55 11 98111-2202",
    observacoes: "",
    origem: "rose",
    status: "ativa",
    consentimentoLgpd: true,
    criadoEm: "2026-06-15",
  },
  {
    id: "c3",
    nome: "Helena Duarte",
    whatsapp: "+55 11 98111-2203",
    observacoes: "",
    origem: "rose",
    status: "ativa",
    consentimentoLgpd: true,
    criadoEm: "2026-06-20",
  },
  {
    id: "c4",
    nome: "Patrícia Lima",
    whatsapp: "+55 11 98111-2204",
    observacoes: "",
    origem: "rose",
    status: "ativa",
    consentimentoLgpd: true,
    criadoEm: "2026-07-01",
  },
  {
    id: "c5",
    nome: "Juliana Ramos",
    whatsapp: "+55 11 98111-2205",
    observacoes: "",
    origem: "rose",
    status: "ativa",
    consentimentoLgpd: true,
    criadoEm: "2026-07-10",
  },
  {
    id: "c6",
    nome: "Carla Souza",
    whatsapp: "+55 11 98111-2206",
    observacoes: "",
    origem: "rose",
    status: "ativa",
    consentimentoLgpd: true,
    criadoEm: "2026-07-18",
  },
  {
    id: "c7",
    nome: "Beatriz Nunes",
    whatsapp: "+55 11 98111-2207",
    observacoes: "",
    origem: "rose",
    status: "ativa",
    consentimentoLgpd: true,
    criadoEm: "2026-08-02",
  },
  {
    id: "c8",
    nome: "Renata Alves",
    whatsapp: "+55 11 98111-2208",
    observacoes: "",
    origem: "rose",
    status: "ativa",
    consentimentoLgpd: true,
    criadoEm: "2026-08-20",
  },
];

type ItemPedidoInicial = {
  clienteId: string;
  produtoId: string;
  deslocamentoLembreteDias: number;
};

const itensPedidoInicial: ItemPedidoInicial[] = [
  { clienteId: "c1", produtoId: "p1", deslocamentoLembreteDias: -3 },
  { clienteId: "c2", produtoId: "p2", deslocamentoLembreteDias: 0 },
  { clienteId: "c3", produtoId: "p3", deslocamentoLembreteDias: 0 },
  { clienteId: "c4", produtoId: "p4", deslocamentoLembreteDias: 0 },
  { clienteId: "c5", produtoId: "p5", deslocamentoLembreteDias: 1 },
  { clienteId: "c6", produtoId: "p1", deslocamentoLembreteDias: 2 },
  { clienteId: "c7", produtoId: "p2", deslocamentoLembreteDias: 4 },
  { clienteId: "c8", produtoId: "p3", deslocamentoLembreteDias: 6 },
];

function buscarCliente(clienteId: string): Cliente {
  const cliente = clientes.find((item) => item.id === clienteId);
  if (!cliente) {
    throw new Error(`Cliente não encontrado: ${clienteId}`);
  }
  return cliente;
}

function buscarProduto(produtoId: string): Produto {
  const produto = produtos.find((item) => item.id === produtoId);
  if (!produto) {
    throw new Error(`Produto não encontrado: ${produtoId}`);
  }
  return produto;
}

export const pedidos: Pedido[] = itensPedidoInicial.map((item, indice) => {
  const cliente = buscarCliente(item.clienteId);
  const produto = buscarProduto(item.produtoId);
  const dataLembrete = somarDias(hoje(), item.deslocamentoLembreteDias);
  const dataPedido = somarDias(dataLembrete, -produto.prazoRecompraDias);

  return {
    id: `o${indice + 1}`,
    clienteId: cliente.id,
    clienteNome: cliente.nome,
    produtoId: produto.id,
    produtoNome: produto.nome,
    quantidade: 1,
    dataPedido,
    dataLembrete,
    lembreteStatus: "pendente",
  };
});
