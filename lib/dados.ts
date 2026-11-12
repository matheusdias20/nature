import type { Cliente, Pedido, Produto } from "@/types";
import { calcularDataLembrete } from "@/lib/lembretes";
import { clientes, pedidos, produtos } from "@/lib/mock";

function gerarId(prefixo: string, lista: { id: string }[]): string {
  return `${prefixo}${lista.length + 1}`;
}

export async function listarProdutos(): Promise<Produto[]> {
  return produtos;
}

export async function listarClientes(): Promise<Cliente[]> {
  return clientes;
}

export async function listarPedidos(): Promise<Pedido[]> {
  return pedidos;
}

export async function criarCliente(
  dados: Omit<Cliente, "id" | "criadoEm">,
): Promise<Cliente> {
  const cliente: Cliente = {
    ...dados,
    id: gerarId("c", clientes),
    criadoEm: new Date().toISOString().slice(0, 10),
  };

  clientes.push(cliente);
  return cliente;
}

export async function criarPedido(dados: {
  clienteId: string;
  produtoId: string;
  quantidade: number;
  dataPedido: string;
}): Promise<Pedido> {
  const cliente = clientes.find((item) => item.id === dados.clienteId);
  if (!cliente) {
    throw new Error(`Cliente não encontrado: ${dados.clienteId}`);
  }

  const produto = produtos.find((item) => item.id === dados.produtoId);
  if (!produto) {
    throw new Error(`Produto não encontrado: ${dados.produtoId}`);
  }

  const pedido: Pedido = {
    id: gerarId("o", pedidos),
    clienteId: cliente.id,
    clienteNome: cliente.nome,
    produtoId: produto.id,
    produtoNome: produto.nome,
    quantidade: dados.quantidade,
    dataPedido: dados.dataPedido,
    dataLembrete: calcularDataLembrete(
      dados.dataPedido,
      produto.prazoRecompraDias,
    ),
    lembreteStatus: "pendente",
  };

  pedidos.push(pedido);
  return pedido;
}
