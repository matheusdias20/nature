// Datas são representadas como texto no formato AAAA-MM-DD.

export type OrigemCliente = "rose" | "site";

export type StatusCliente = "ativa" | "novo_contato";

export type StatusLembrete = "pendente" | "atendido";

export type ClasseLembrete = "atrasada" | "hoje" | "semana" | "futuro";

export type Cliente = {
  id: string;
  nome: string;
  whatsapp: string;
  observacoes: string;
  origem: OrigemCliente;
  status: StatusCliente;
  consentimentoLgpd: boolean;
  /** Data e hora ISO 8601 (não AAAA-MM-DD), para mostrar o horário do contato. */
  criadoEm: string;
};

export type Produto = {
  id: string;
  nome: string;
  preco: number;
  prazoRecompraDias: number;
  ativo: boolean;
};

export type Pedido = {
  id: string;
  clienteId: string;
  clienteNome: string;
  produtoId: string;
  produtoNome: string;
  quantidade: number;
  dataPedido: string;
  dataLembrete: string;
  lembreteStatus: StatusLembrete;
};
