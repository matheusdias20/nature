import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import type { Cliente, ClasseLembrete, Pedido, Produto } from "@/types";
import { db } from "@/lib/firebase";
import { calcularDataLembrete, classificarLembrete } from "@/lib/datas";

const COLECAO_CLIENTES = "clientes";
const COLECAO_PRODUTOS = "produtos";
const COLECAO_PEDIDOS = "pedidos";

export type LembretePendente = Pedido & { classe: ClasseLembrete };

export async function listarProdutos(): Promise<Produto[]> {
  const consulta = query(collection(db, COLECAO_PRODUTOS), orderBy("nome"));
  const resultado = await getDocs(consulta);
  return resultado.docs.map((documento) => documento.data() as Produto);
}

export async function listarClientes(): Promise<Cliente[]> {
  const consulta = query(collection(db, COLECAO_CLIENTES), orderBy("nome"));
  const resultado = await getDocs(consulta);
  return resultado.docs.map(
    (documento) => ({ ...documento.data(), id: documento.id }) as Cliente,
  );
}

export async function criarContatoSite(dados: {
  nome: string;
  whatsapp: string;
  observacoes: string;
}): Promise<void> {
  await addDoc(collection(db, COLECAO_CLIENTES), {
    nome: dados.nome.trim(),
    whatsapp: dados.whatsapp.replace(/\D/g, ""),
    observacoes: dados.observacoes,
    origem: "site",
    status: "novo_contato",
    consentimentoLgpd: true,
    criadoEm: new Date().toISOString(),
  });
}

export async function criarCliente(
  dados: Omit<Cliente, "id" | "criadoEm">,
): Promise<Cliente> {
  const referencia = doc(collection(db, COLECAO_CLIENTES));
  const cliente: Cliente = {
    ...dados,
    id: referencia.id,
    criadoEm: new Date().toISOString(),
  };

  await setDoc(referencia, cliente);
  return cliente;
}

export async function atualizarCliente(
  id: string,
  dados: Partial<Omit<Cliente, "id">>,
): Promise<void> {
  await updateDoc(doc(db, COLECAO_CLIENTES, id), dados);
}

export async function excluirCliente(id: string): Promise<void> {
  await deleteDoc(doc(db, COLECAO_CLIENTES, id));
}

export async function excluirClienteComPedidos(clienteId: string): Promise<void> {
  const consulta = query(
    collection(db, COLECAO_PEDIDOS),
    where("clienteId", "==", clienteId),
  );
  const resultado = await getDocs(consulta);
  const referenciasPedidos = resultado.docs.map((documento) => documento.ref);
  const referenciaCliente = doc(db, COLECAO_CLIENTES, clienteId);

  const TAMANHO_LOTE = 400;
  const lotes: (typeof referenciasPedidos)[] = [];
  for (let i = 0; i < referenciasPedidos.length; i += TAMANHO_LOTE) {
    lotes.push(referenciasPedidos.slice(i, i + TAMANHO_LOTE));
  }
  if (lotes.length === 0) lotes.push([]);

  for (let i = 0; i < lotes.length; i++) {
    const lote = writeBatch(db);
    for (const referencia of lotes[i]) {
      lote.delete(referencia);
    }
    if (i === lotes.length - 1) {
      lote.delete(referenciaCliente);
    }
    await lote.commit();
  }
}

export async function listarPedidos(): Promise<Pedido[]> {
  const consulta = query(
    collection(db, COLECAO_PEDIDOS),
    orderBy("dataPedido", "desc"),
  );
  const resultado = await getDocs(consulta);
  return resultado.docs.map((documento) => documento.data() as Pedido);
}

export async function criarPedido(dados: {
  clienteId: string;
  clienteNome: string;
  produtoId: string;
  produtoNome: string;
  quantidade: number;
  dataPedido: string;
  prazoRecompraDias: number;
}): Promise<Pedido> {
  const referencia = doc(collection(db, COLECAO_PEDIDOS));
  const pedido: Pedido = {
    id: referencia.id,
    clienteId: dados.clienteId,
    clienteNome: dados.clienteNome,
    produtoId: dados.produtoId,
    produtoNome: dados.produtoNome,
    quantidade: dados.quantidade,
    dataPedido: dados.dataPedido,
    dataLembrete: calcularDataLembrete(
      dados.dataPedido,
      dados.prazoRecompraDias,
    ),
    lembreteStatus: "pendente",
  };

  const consultaPendentesAnteriores = query(
    collection(db, COLECAO_PEDIDOS),
    where("clienteId", "==", dados.clienteId),
    where("produtoId", "==", dados.produtoId),
    where("lembreteStatus", "==", "pendente"),
  );
  const pendentesAnteriores = await getDocs(consultaPendentesAnteriores);

  const lote = writeBatch(db);
  lote.set(referencia, pedido);
  pendentesAnteriores.docs.forEach((documento) => {
    lote.update(documento.ref, { lembreteStatus: "atendido" });
  });
  await lote.commit();

  return pedido;
}

export async function listarLembretesPendentes(): Promise<
  LembretePendente[]
> {
  const consulta = query(
    collection(db, COLECAO_PEDIDOS),
    where("lembreteStatus", "==", "pendente"),
    orderBy("dataLembrete", "asc"),
  );
  const resultado = await getDocs(consulta);
  return resultado.docs.map((documento) => {
    const pedido = documento.data() as Pedido;
    return { ...pedido, classe: classificarLembrete(pedido.dataLembrete) };
  });
}

export async function marcarLembreteAtendido(idPedido: string): Promise<void> {
  await updateDoc(doc(db, COLECAO_PEDIDOS, idPedido), {
    lembreteStatus: "atendido",
  });
}
