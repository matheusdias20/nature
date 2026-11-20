import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// Arredonda os cantos dos prints em docs/prints (o GitHub não aplica estilo
// nenhum no README, então o arredondamento precisa estar no próprio PNG).

const DIRETORIO_RAIZ = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIRETORIO_PRINTS = path.join(DIRETORIO_RAIZ, "docs", "prints");

const RAIO_PX = 80; // 40px de design, dobrado pelo deviceScaleFactor 2 dos prints
const BORDA_COR = "#E2D6C4";
const BORDA_LARGURA = 2;

let sharpCarregado;

async function carregarSharp() {
  if (sharpCarregado !== undefined) return sharpCarregado;
  try {
    const modulo = await import("sharp");
    sharpCarregado = modulo.default;
  } catch {
    console.error(
      'O pacote "sharp" não está instalado. Rode "npm install --no-save sharp" antes de arredondar os prints.',
    );
    sharpCarregado = null;
  }
  return sharpCarregado;
}

async function cantoJaTransparente(sharp, caminho) {
  const { data, info } = await sharp(caminho)
    .ensureAlpha()
    .extract({ left: 0, top: 0, width: 1, height: 1 })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const canalAlpha = info.channels - 1;
  return data[canalAlpha] === 0;
}

// Arredonda uma imagem em docs/prints, sobrescrevendo o arquivo. Pula
// imagens que já têm o canto superior esquerdo transparente (idempotente).
// Retorna false (sem avisar) se o sharp não estiver disponível ou se a
// imagem já estiver arredondada.
export async function arredondarImagem(caminho) {
  const sharp = await carregarSharp();
  if (!sharp) return false;

  if (await cantoJaTransparente(sharp, caminho)) {
    return false;
  }

  const { width, height } = await sharp(caminho).metadata();

  const mascara = Buffer.from(
    `<svg width="${width}" height="${height}"><rect x="0" y="0" width="${width}" height="${height}" rx="${RAIO_PX}" ry="${RAIO_PX}" fill="#fff"/></svg>`,
  );

  const inset = BORDA_LARGURA / 2;
  const raioBorda = Math.max(RAIO_PX - inset, 0);
  const borda = Buffer.from(
    `<svg width="${width}" height="${height}"><rect x="${inset}" y="${inset}" width="${width - BORDA_LARGURA}" height="${height - BORDA_LARGURA}" rx="${raioBorda}" ry="${raioBorda}" fill="none" stroke="${BORDA_COR}" stroke-width="${BORDA_LARGURA}"/></svg>`,
  );

  const resultado = await sharp(caminho)
    .ensureAlpha()
    .composite([
      { input: mascara, blend: "dest-in" },
      { input: borda, blend: "over" },
    ])
    .png()
    .toBuffer();

  await writeFile(caminho, resultado);
  return true;
}

export async function arredondarPrints() {
  const sharp = await carregarSharp();
  if (!sharp) return;

  const arquivos = (await readdir(DIRETORIO_PRINTS)).filter((nome) =>
    nome.toLowerCase().endsWith(".png"),
  );

  for (const nome of arquivos) {
    const caminho = path.join(DIRETORIO_PRINTS, nome);
    const alterou = await arredondarImagem(caminho);
    console.log(alterou ? `✔ ${nome}` : `– ${nome} (já arredondado)`);
  }
}

const ehExecucaoDireta =
  process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url;

if (ehExecucaoDireta) {
  arredondarPrints();
}
