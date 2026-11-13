import { readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const PASTA_IMAGENS = path.join(process.cwd(), "public", "img");
const ARQUIVO_MANIFESTO = path.join(process.cwd(), "lib", "imagens-manifesto.json");

const PRIORIDADE_EXTENSOES = ["webp", "png", "jpg", "jpeg"];

function gerarManifesto() {
  const arquivos = readdirSync(PASTA_IMAGENS);
  const extensoesPorNome = new Map();

  for (const arquivo of arquivos) {
    const extensao = path.extname(arquivo).slice(1).toLowerCase();
    if (!PRIORIDADE_EXTENSOES.includes(extensao)) continue;

    const nome = path.basename(arquivo, path.extname(arquivo));
    const extensoesExistentes = extensoesPorNome.get(nome) ?? [];
    extensoesExistentes.push(extensao);
    extensoesPorNome.set(nome, extensoesExistentes);
  }

  const manifesto = {};
  for (const [nome, extensoes] of [...extensoesPorNome.entries()].sort()) {
    const melhorExtensao = PRIORIDADE_EXTENSOES.find((extensao) =>
      extensoes.includes(extensao),
    );
    manifesto[nome] = melhorExtensao;
  }

  writeFileSync(ARQUIVO_MANIFESTO, `${JSON.stringify(manifesto, null, 2)}\n`);
  console.log(
    `Manifesto gerado com ${Object.keys(manifesto).length} imagens em ${ARQUIVO_MANIFESTO}`,
  );
}

gerarManifesto();
