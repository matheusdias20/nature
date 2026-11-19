import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const DIRETORIO_RAIZ = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIRETORIO_PRINTS = path.join(DIRETORIO_RAIZ, "docs", "prints");

const URL_BASE = process.env.PRINTS_URL ?? "https://nature-ivory.vercel.app";
const EMAIL = process.env.PRINTS_EMAIL;
const SENHA = process.env.PRINTS_SENHA;

if (!EMAIL || !SENHA) {
  console.error(
    "Faltam variáveis de ambiente. Defina PRINTS_EMAIL e PRINTS_SENHA antes de rodar o script.",
  );
  process.exit(1);
}

const VIEWPORT_DESKTOP = { width: 1440, height: 900 };
const VIEWPORT_MOBILE = { width: 390, height: 844 };

async function prepararPagina(page) {
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready);
}

async function capturar(page, nomeArquivo, opcoes = {}) {
  const destino = path.join(DIRETORIO_PRINTS, nomeArquivo);
  try {
    await page.screenshot({ path: destino, ...opcoes });
    console.log(`✔ ${nomeArquivo}`);
  } catch (erro) {
    console.error(`✘ Falhou ao gerar ${nomeArquivo}: ${erro.message}`);
  }
}

async function login(page, { mobile = false } = {}) {
  const sufixo = mobile ? "-mobile" : "";
  await page.goto(`${URL_BASE}/login`);
  await prepararPagina(page);
  await page.locator(`#email${sufixo}`).fill(EMAIL);
  await page.locator(`#senha${sufixo}`).fill(SENHA);
  await page.getByRole("button", { name: "Entrar no painel" }).click();
  await page.waitForURL(`${URL_BASE}/painel`, { timeout: 15000 });
  await prepararPagina(page);
}

async function main() {
  await mkdir(DIRETORIO_PRINTS, { recursive: true });

  const navegador = await chromium.launch();

  // --- Contexto desktop (prints 01 a 10) ---
  const contextoDesktop = await navegador.newContext({
    viewport: VIEWPORT_DESKTOP,
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  const paginaDesktop = await contextoDesktop.newPage();

  // 01 - home, topo
  await paginaDesktop.goto(`${URL_BASE}/`);
  await prepararPagina(paginaDesktop);
  await capturar(paginaDesktop, "01-home.png");

  // 02 - formulário de contato
  try {
    const secaoContato = paginaDesktop.locator("#contato");
    await secaoContato.scrollIntoViewIfNeeded();
    await prepararPagina(paginaDesktop);
    // a seção usa Revelar (entrada com fade ao rolar); espera a transição concluir
    await secaoContato.locator("form").waitFor({ state: "visible" });
    await paginaDesktop.waitForTimeout(300);
    await capturar(paginaDesktop, "02-formulario-contato.png", {
      clip: await boundingBoxSeguro(secaoContato),
    });
  } catch (erro) {
    console.error(`✘ Falhou ao gerar 02-formulario-contato.png: ${erro.message}`);
  }

  // 03 - produtos, página inteira
  await paginaDesktop.goto(`${URL_BASE}/produtos`);
  await prepararPagina(paginaDesktop);
  await capturar(paginaDesktop, "03-produtos.png", { fullPage: true });

  // 04 - privacidade, primeira dobra
  await paginaDesktop.goto(`${URL_BASE}/privacidade`);
  await prepararPagina(paginaDesktop);
  await capturar(paginaDesktop, "04-privacidade.png");

  // 05 - login
  await paginaDesktop.goto(`${URL_BASE}/login`);
  await prepararPagina(paginaDesktop);
  await capturar(paginaDesktop, "05-login.png");

  // login para os prints autenticados
  try {
    await login(paginaDesktop);

    // 06 - painel, cliente selecionada com mensagem sugerida aberta
    try {
      await paginaDesktop
        .getByRole("button", { name: "Gerar mensagem" })
        .first()
        .click();
      await paginaDesktop.getByLabel("Mensagem sugerida").waitFor();
      await capturar(paginaDesktop, "06-painel-semana.png");
    } catch (erro) {
      console.error(`✘ Falhou ao gerar 06-painel-semana.png: ${erro.message}`);
    }

    // 07 - clientes, bloco de novos contatos visível
    try {
      await paginaDesktop.goto(`${URL_BASE}/painel/clientes`);
      await prepararPagina(paginaDesktop);
      await capturar(paginaDesktop, "07-clientes.png");
    } catch (erro) {
      console.error(`✘ Falhou ao gerar 07-clientes.png: ${erro.message}`);
    }

    // 08 - ficha de cliente com formulário "Editar dados" aberto
    try {
      await paginaDesktop.goto(`${URL_BASE}/painel/clientes`);
      await prepararPagina(paginaDesktop);
      await paginaDesktop.getByRole("row").nth(1).click().catch(() => {});
      await paginaDesktop
        .getByRole("button", { name: "Editar dados" })
        .first()
        .click();
      await paginaDesktop.getByLabel("Nome").first().waitFor();
      await capturar(paginaDesktop, "08-editar-cliente.png");
      await paginaDesktop.getByRole("button", { name: "Cancelar" }).first().click();
    } catch (erro) {
      console.error(`✘ Falhou ao gerar 08-editar-cliente.png: ${erro.message}`);
    }

    // 09 - novo pedido, cliente/produto/data preenchidos, sem salvar
    try {
      await paginaDesktop.goto(`${URL_BASE}/painel/pedidos/novo`);
      await prepararPagina(paginaDesktop);

      await paginaDesktop
        .getByRole("combobox", { name: "Quem fez o pedido" })
        .first()
        .click();
      await paginaDesktop.getByRole("option").first().click();

      await paginaDesktop.getByRole("radio").first().check();

      await paginaDesktop.getByRole("button", { name: "Data do pedido" }).first().click();
      await paginaDesktop.getByRole("button", { name: "Hoje" }).first().click();

      await capturar(paginaDesktop, "09-novo-pedido.png");

      // 10 - salvar pedido e capturar a confirmação
      await paginaDesktop.getByRole("button", { name: "Salvar pedido" }).click();
      await paginaDesktop.getByText("Pedido salvo").waitFor();
      await capturar(paginaDesktop, "10-pedido-salvo.png");
    } catch (erro) {
      console.error(
        `✘ Falhou ao gerar 09-novo-pedido.png / 10-pedido-salvo.png: ${erro.message}`,
      );
    }
  } catch (erro) {
    console.error(`✘ Falhou ao fazer login para os prints autenticados: ${erro.message}`);
  }

  await contextoDesktop.close();

  // --- Contexto mobile (prints 11 e 12) ---
  const contextoMobile = await navegador.newContext({
    viewport: VIEWPORT_MOBILE,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const paginaMobile = await contextoMobile.newPage();

  // 11 - home no celular, primeira dobra
  await paginaMobile.goto(`${URL_BASE}/`);
  await prepararPagina(paginaMobile);
  await capturar(paginaMobile, "11-mobile-home.png");

  // 12 - painel no celular, já logada
  try {
    await login(paginaMobile, { mobile: true });
    await paginaMobile.goto(`${URL_BASE}/painel`);
    await prepararPagina(paginaMobile);
    await capturar(paginaMobile, "12-mobile-painel.png");
  } catch (erro) {
    console.error(`✘ Falhou ao gerar 12-mobile-painel.png: ${erro.message}`);
  }

  await contextoMobile.close();
  await navegador.close();
}

async function boundingBoxSeguro(locator) {
  const caixa = await locator.boundingBox();
  if (!caixa) throw new Error("Elemento sem caixa delimitadora visível");
  return caixa;
}

main();
