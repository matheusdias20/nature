export type CategoriaProduto = "rosto" | "corpo";

export type ProdutoVitrine = {
  id: string;
  nome: string;
  preco: number;
  descricaoCurta: string;
  imagem: string;
  tamanho: string;
  destaque: boolean;
  categoria?: CategoriaProduto;
};

export const produtosVitrine: ProdutoVitrine[] = [
  {
    id: "creme-calendula",
    nome: "Creme Facial Calêndula",
    preco: 69.9,
    descricaoCurta: "Hidratação leve para o dia a dia",
    imagem: "produto-creme-calendula.png",
    tamanho: "50 g",
    destaque: true,
    categoria: "rosto",
  },
  {
    id: "serum-camomila",
    nome: "Sérum de Camomila",
    preco: 79.9,
    descricaoCurta: "Sérum facial calmante",
    imagem: "produto-serum-camomila.png",
    tamanho: "30 ml",
    destaque: false,
    categoria: "rosto",
  },
  {
    id: "hidratante-karite",
    nome: "Hidratante Corporal Karité",
    preco: 54.9,
    descricaoCurta: "Pele macia por mais tempo",
    imagem: "produto-hidratante-karite.png",
    tamanho: "200 ml",
    destaque: false,
    categoria: "corpo",
  },
  {
    id: "sabonete-aveia",
    nome: "Sabonete de Aveia",
    preco: 24.9,
    descricaoCurta: "Limpeza suave",
    imagem: "produto-sabonete-aveia.png",
    tamanho: "90 g",
    destaque: false,
    categoria: "corpo",
  },
  {
    id: "oleo-amendoas",
    nome: "Óleo de Amêndoas",
    preco: 49.9,
    descricaoCurta: "Óleo multiuso para rosto e corpo",
    imagem: "produto-oleo-amendoas.png",
    tamanho: "60 ml",
    destaque: false,
    categoria: "corpo",
  },
  {
    id: "kit",
    nome: "Kit Naturê",
    preco: 189.9,
    descricaoCurta: "Seleção completa para a rotina de cuidado",
    imagem: "produto-kit.png",
    tamanho: "4 itens",
    destaque: false,
  },
];

export const produtosCatalogo = produtosVitrine.filter(
  (produto) => produto.categoria !== undefined,
);

export function filtrarPorCategoria(
  categoria: CategoriaProduto | "todos",
): ProdutoVitrine[] {
  if (categoria === "todos") return produtosCatalogo;
  return produtosCatalogo.filter((produto) => produto.categoria === categoria);
}

export type Depoimento = {
  id: string;
  texto: string;
  nome: string;
  detalhe: string;
  foto: string;
};

export const depoimentos: Depoimento[] = [
  {
    id: "camila-r",
    texto:
      "A Rose me avisa na hora certa que o creme está acabando. Nunca mais fiquei sem.",
    nome: "Camila R.",
    detalhe: "Cliente há 1 ano",
    foto: "cliente-1.jpg",
  },
  {
    id: "leticia-m",
    texto:
      "Ela indicou o sérum para a minha pele e acertou de primeira. É atendimento de quem conhece.",
    nome: "Letícia M.",
    detalhe: "Usa o Sérum de Camomila",
    foto: "cliente-2.jpg",
  },
  {
    id: "marta-s",
    texto:
      "Gosto de ser atendida pelo nome. Recebo a mensagem, escolho e pronto. Simples assim.",
    nome: "Marta S.",
    detalhe: "Cliente há 2 anos",
    foto: "cliente-3.jpg",
  },
  {
    id: "fernanda-l",
    texto:
      "O sabonete de aveia virou rotina aqui em casa. Cheiro leve e pele macia.",
    nome: "Fernanda L.",
    detalhe: "Usa o Sabonete de Aveia",
    foto: "cliente-4.jpg",
  },
  {
    id: "priscila-a",
    texto:
      "Prático: a Rose avisa pelo WhatsApp e eu só confirmo o pedido.",
    nome: "Priscila A.",
    detalhe: "Cliente há 6 meses",
    foto: "cliente-5.jpg",
  },
  {
    id: "renata-t",
    texto:
      "Hidrata sem pesar e tem cheiro agradável. Recomendo para quem tem a pele seca.",
    nome: "Renata T.",
    detalhe: "Usa o Hidratante de Karité",
    foto: "cliente-6.jpg",
  },
];
