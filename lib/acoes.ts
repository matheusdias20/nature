"use server";

import { criarContatoSite } from "@/lib/firestore";

export async function cadastrarLeadSite(dados: {
  nome: string;
  whatsapp: string;
  observacoes: string;
}): Promise<void> {
  await criarContatoSite(dados);
}
