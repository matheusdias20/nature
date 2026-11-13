import PaginaClientes from "@/components/consultora/PaginaClientes";

// Área privada, com dados carregados após o login: não se aplica navegação instantânea.
export const instant = false;

export default function Clientes() {
  return <PaginaClientes />;
}
