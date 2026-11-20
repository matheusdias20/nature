import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Gera os SVGs de amostra da paleta de cores da Naturê em
// docs/branding/swatches, a partir de uma única lista de cores para não
// haver divergência entre o README e o branding kit.

const DIRETORIO_RAIZ = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIRETORIO_BRANDING = path.join(DIRETORIO_RAIZ, "docs", "branding");
const DIRETORIO_SWATCHES = path.join(DIRETORIO_BRANDING, "swatches");

const COR_BORDA_BLOCO = "#CDBFAA";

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
      { nome: "Texto de corpo", hex: "3F4A44" },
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
      { nome: "Argila texto suave", hex: "4A3A30" },
      { nome: "Ocre borda", hex: "C9B574" },
    ],
  },
  {
    titulo: "Bordas",
    cores: [
      { nome: "Borda quente", hex: "E2D6C4" },
      { nome: "Borda de campo", hex: "CDBFAA" },
    ],
  },
  {
    titulo: "Ações de exclusão",
    cores: [
      { nome: "Perigo", hex: "B3392B" },
      { nome: "Perigo claro", hex: "FBE9E4" },
      { nome: "Perigo escuro", hex: "962F23" },
    ],
  },
  {
    titulo: "Interação e superfícies",
    cores: [
      { nome: "Sálvia escura", hex: "243B2D" },
      { nome: "Sálvia média", hex: "5E7A66" },
      { nome: "Sálvia suave", hex: "3F5C4B" },
      { nome: "Branco", hex: "FFFFFF" },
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

async function main() {
  await gerarAmostras();
}

main();
