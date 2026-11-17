import PaginaNovoPedido from "@/components/consultora/PaginaNovoPedido";

// Área privada, com dados carregados após o login: não se aplica navegação instantânea.
export const instant = false;

export default function NovoPedido() {
  return <PaginaNovoPedido />;
}
