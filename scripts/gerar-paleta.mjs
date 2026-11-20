import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Gera os SVGs da paleta de cores da Naturê (amostras individuais e o
// cartaz docs/branding/paleta.svg), a partir de uma única lista de cores
// para não haver divergência entre os dois.

const DIRETORIO_RAIZ = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIRETORIO_BRANDING = path.join(DIRETORIO_RAIZ, "docs", "branding");
const DIRETORIO_SWATCHES = path.join(DIRETORIO_BRANDING, "swatches");

const COR_BORDA = "#E2D6C4";
const COR_BORDA_BLOCO = "#CDBFAA";
const COR_FUNDO = "#FFFFFF";
const COR_TEXTO_NOME = "#1F2A24";
const COR_TEXTO_CODIGO = "#4A5650";

const GRUPOS = [
  {
    titulo: "Fundos",
    cores: [
      { nome: "Creme", hex: "FAF6F0" },
      { nome: "Areia", hex: "F1E4D3" },
      { nome: "Sálvia clara", hex: "DDE6D3" },
      { nome: "Sálvia clara 2", hex: "E4EBDD" },
      { nome: "Sálvia clara 3", hex: "C5D3BB" },
    ],
  },
  {
    titulo: "Texto",
    cores: [
      { nome: "Grafite verde", hex: "1F2A24" },
      { nome: "Cinza verde", hex: "4A5650" },
      { nome: "Sálvia", hex: "2F4A3A" },
    ],
  },
  {
    titulo: "Acentos",
    cores: [
      { nome: "Terracota", hex: "C8734F" },
      { nome: "Terracota texto", hex: "A9502F" },
    ],
  },
  {
    titulo: "Estados do painel",
    cores: [
      { nome: "Argila", hex: "F3D9CB" },
      { nome: "Argila texto", hex: "7A3A20" },
      { nome: "Ocre", hex: "F0DDAA" },
      { nome: "Ocre texto", hex: "4A3F12" },
      { nome: "Neutro", hex: "EFE8DC" },
    ],
  },
  {
    titulo: "Bordas",
    cores: [{ nome: "Borda quente", hex: "E2D6C4" }],
  },
  {
    titulo: "Ações de exclusão",
    cores: [
      { nome: "Perigo", hex: "B3392B" },
      { nome: "Perigo claro", hex: "FBE9E4" },
    ],
  },
];

function svgAmostra(hex) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="24" viewBox="0 0 48 24" role="img" aria-label="#${hex}">
  <rect x="0.75" y="0.75" width="46.5" height="22.5" rx="6" fill="#${hex}" stroke="${COR_BORDA_BLOCO}" stroke-width="1.5"/>
</svg>
`;
}

async function gerarAmostras() {
  await mkdir(DIRETORIO_SWATCHES, { recursive: true });
  for (const grupo of GRUPOS) {
    for (const cor of grupo.cores) {
      const destino = path.join(DIRETORIO_SWATCHES, `${cor.hex}.svg`);
      await writeFile(destino, svgAmostra(cor.hex), "utf8");
      console.log(`✔ swatches/${cor.hex}.svg`);
    }
  }
}

const LARGURA_CARTAZ = 880;
const MARGEM = 16;
const CARD_LARGURA = 200;
const CARD_ALTURA = 120;
const CARD_ESPACO = 16;
const CARDS_POR_LINHA = 4;
const BLOCO_ALTURA = 72;
const BLOCO_RAIO = 14;
const TITULO_ALTURA = 28;

function cartaoCor(x, y, cor) {
  const blocoX = x + 12;
  const blocoY = y + 12;
  const blocoLargura = CARD_LARGURA - 24;

  return `
  <g>
    <rect x="${x}" y="${y}" width="${CARD_LARGURA}" height="${CARD_ALTURA}" rx="12" fill="${COR_FUNDO}" stroke="${COR_BORDA}" stroke-width="1"/>
    <rect x="${blocoX}" y="${blocoY}" width="${blocoLargura}" height="${BLOCO_ALTURA}" rx="${BLOCO_RAIO}" fill="#${cor.hex}" stroke="${COR_BORDA_BLOCO}" stroke-width="1.5"/>
    <text x="${blocoX}" y="${blocoY + BLOCO_ALTURA + 18}" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="600" fill="${COR_TEXTO_NOME}">${cor.nome}</text>
    <text x="${blocoX}" y="${blocoY + BLOCO_ALTURA + 34}" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="${COR_TEXTO_CODIGO}">#${cor.hex}</text>
  </g>`;
}

function montarCartaz() {
  const partes = [];
  let y = MARGEM;

  for (const grupo of GRUPOS) {
    partes.push(
      `<text x="${MARGEM}" y="${y + 18}" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" fill="${COR_TEXTO_NOME}">${grupo.titulo}</text>`,
    );
    y += TITULO_ALTURA;

    const linhas = Math.ceil(grupo.cores.length / CARDS_POR_LINHA);
    grupo.cores.forEach((cor, indice) => {
      const coluna = indice % CARDS_POR_LINHA;
      const linha = Math.floor(indice / CARDS_POR_LINHA);
      const x = MARGEM + coluna * (CARD_LARGURA + CARD_ESPACO);
      const cardY = y + linha * (CARD_ALTURA + CARD_ESPACO);
      partes.push(cartaoCor(x, cardY, cor));
    });

    y += linhas * CARD_ALTURA + (linhas - 1) * CARD_ESPACO;
    y += CARD_ESPACO + 16; // respiro antes do próximo grupo
  }

  const alturaTotal = y - 16 + MARGEM;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${LARGURA_CARTAZ}" height="${alturaTotal}" viewBox="0 0 ${LARGURA_CARTAZ} ${alturaTotal}" role="img" aria-label="Paleta de cores da Naturê">
  <rect x="0" y="0" width="${LARGURA_CARTAZ}" height="${alturaTotal}" fill="${COR_FUNDO}" stroke="${COR_BORDA}" stroke-width="1"/>
  ${partes.join("\n")}
</svg>
`;
}

async function gerarCartaz() {
  const destino = path.join(DIRETORIO_BRANDING, "paleta.svg");
  await writeFile(destino, montarCartaz(), "utf8");
  console.log("✔ paleta.svg");
}

async function main() {
  await gerarAmostras();
  await gerarCartaz();
}

main();
