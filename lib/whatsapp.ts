const NUMERO_WHATSAPP_ROSE = process.env.NEXT_PUBLIC_WHATSAPP_ROSE ?? "";

export function linkWhatsapp(mensagem: string): string {
  return `https://wa.me/${NUMERO_WHATSAPP_ROSE}?text=${encodeURIComponent(mensagem)}`;
}

export function mensagemProduto(nomeProduto: string): string {
  return `Oi, Rose! Quero saber mais sobre o produto ${nomeProduto}.`;
}

export const MENSAGEM_WHATSAPP_RODAPE = "Oi, Rose! Vim pelo site da Naturê.";
