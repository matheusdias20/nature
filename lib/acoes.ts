"use server";

import { criarCliente } from "@/lib/dados";

export async function cadastrarLeadSite(dados: {
  nome: string;
  whatsapp: string;
}): Promise<void> {
  await criarCliente({
    nome: dados.nome,
    whatsapp: dados.whatsapp,
    observacoes: "",
    origem: "site",
    status: "novo_contato",
    consentimentoLgpd: true,
  });
}
