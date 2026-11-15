import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import {
  collection,
  doc,
  getDocs,
  getFirestore,
  query,
  setDoc,
  where,
  writeBatch,
} from "firebase/firestore";

const configuracaoFirebase = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const FUSO_HORARIO = "America/Sao_Paulo";
const TAMANHO_LOTE = 400;

function paraDataUtc(data) {
  const [ano, mes, dia] = data.split("-").map(Number);
  return new Date(Date.UTC(ano, mes - 1, dia));
}

function paraTexto(data) {
  const ano = data.getUTCFullYear().toString().padStart(4, "0");
  const mes = (data.getUTCMonth() + 1).toString().padStart(2, "0");
  const dia = data.getUTCDate().toString().padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function hojeSaoPaulo() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: FUSO_HORARIO,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function somarDias(data, dias) {
  const dataBase = paraDataUtc(data);
  dataBase.setUTCDate(dataBase.getUTCDate() + dias);
  return paraTexto(dataBase);
}

function classificarLembrete(dataLembrete, hoje) {
  const diffDias = Math.round(
    (paraDataUtc(dataLembrete).getTime() - paraDataUtc(hoje).getTime()) /
      (1000 * 60 * 60 * 24),
  );
  if (diffDias < 0) return "atrasada";
  if (diffDias === 0) return "hoje";
  if (diffDias >= 1 && diffDias <= 7) return "semana";
  return "futuro";
}

const NOMES_CLIENTES = [
  "Ana Souza",
  "Beatriz Lima",
  "Camila Oliveira",
  "Daniela Costa",
  "Eduarda Santos",
  "Fernanda Almeida",
  "Gabriela Pereira",
  "Helena Rodrigues",
  "Isabela Carvalho",
  "Juliana Ferreira",
  "Larissa Gomes",
  "Mariana Ribeiro",
  "Natália Barbosa",
  "Patrícia Araújo",
  "Rafaela Martins",
  "Simone Teixeira",
  "Tatiane Rocha",
  "Vanessa Cardoso",
];

const OBSERVACOES_POR_INDICE = {
  0: "Prefere cheiro leve",
  4: "Pele sensível",
  8: "Gosta de embalagem para presente",
  12: "Já teve alergia a óleo essencial",
};

function whatsappFicticio(indice) {
  return `1399${String(indice + 1).padStart(7, "0")}`;
}

async function apagarDemoAnterior(db) {
  let apagados = 0;
  for (const colecao of ["pedidos", "clientes"]) {
    const consulta = query(collection(db, colecao), where("demo", "==", true));
    const resultado = await getDocs(consulta);
    const referencias = resultado.docs.map((documento) => documento.ref);

    for (let i = 0; i < referencias.length; i += TAMANHO_LOTE) {
      const lote = writeBatch(db);
      for (const referencia of referencias.slice(i, i + TAMANHO_LOTE)) {
        lote.delete(referencia);
      }
      await lote.commit();
    }
    apagados += referencias.length;
  }
  return apagados;
}

async function main() {
  const app = initializeApp(configuracaoFirebase);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await signInWithEmailAndPassword(
    auth,
    process.env.SEED_EMAIL,
    process.env.SEED_PASSWORD,
  );

  const apagados = await apagarDemoAnterior(db);
  console.log(`Dados de demonstração anteriores apagados: ${apagados}`);

  const resultadoProdutos = await getDocs(collection(db, "produtos"));
  const produtos = resultadoProdutos.docs.map((documento) => documento.data());
  if (produtos.length === 0) {
    throw new Error(
      "Nenhum produto encontrado. Rode `npm run seed` antes de `npm run seed:demo`.",
    );
  }

  const hoje = hojeSaoPaulo();
  const agora = new Date().toISOString();

  const clientesRefs = NOMES_CLIENTES.map((nome, indice) => {
    const ehSite = indice >= 16;
    return {
      ref: doc(collection(db, "clientes")),
      indice,
      nome,
      dados: {
        nome,
        whatsapp: whatsappFicticio(indice),
        observacoes: OBSERVACOES_POR_INDICE[indice] ?? "",
        origem: ehSite ? "site" : "rose",
        status: ehSite ? "novo_contato" : "ativa",
        consentimentoLgpd: true,
        criadoEm: agora,
        demo: true,
      },
    };
  });

  for (const cliente of clientesRefs) {
    await setDoc(cliente.ref, { id: cliente.ref.id, ...cliente.dados });
  }

  // Deslocamentos (em dias, relativos a hoje) dos lembretes pendentes:
  // 2 atrasados, 3 hoje, 5 na semana (1 a 7 dias), 5 futuros (10 a 40 dias).
  const DESLOCAMENTOS_PENDENTES = [
    -29, -7, 0, 0, 0, 1, 2, 3, 5, 7, 10, 15, 20, 30, 40,
  ];
  // Clientes "rose/ativa" que também ganham um pedido antigo já atendido,
  // para o histórico ter 2 ou 3 linhas.
  const COM_UM_PEDIDO_ANTIGO = [0, 2, 4, 6, 8, 10];
  const COM_DOIS_PEDIDOS_ANTIGOS = [0, 2];

  const pedidos = [];

  DESLOCAMENTOS_PENDENTES.forEach((deslocamento, i) => {
    const cliente = clientesRefs[i];
    const produto = produtos[i % produtos.length];
    const dataLembrete = somarDias(hoje, deslocamento);
    const dataPedido = somarDias(dataLembrete, -produto.prazoRecompraDias);
    pedidos.push({
      clienteRef: cliente.ref,
      clienteNome: cliente.nome,
      produto,
      dataPedido,
      dataLembrete,
      lembreteStatus: "pendente",
    });
  });

  // Cliente "rose/ativa" sem lembrete pendente, só com pedido antigo atendido.
  {
    const cliente = clientesRefs[15];
    const produto = produtos[15 % produtos.length];
    const dataLembrete = somarDias(hoje, -60);
    const dataPedido = somarDias(dataLembrete, -produto.prazoRecompraDias);
    pedidos.push({
      clienteRef: cliente.ref,
      clienteNome: cliente.nome,
      produto,
      dataPedido,
      dataLembrete,
      lembreteStatus: "atendido",
    });
  }

  for (const indice of COM_UM_PEDIDO_ANTIGO) {
    const cliente = clientesRefs[indice];
    const produto = produtos[(indice + 1) % produtos.length];
    const dataLembrete = somarDias(hoje, -90 - indice * 5);
    const dataPedido = somarDias(dataLembrete, -produto.prazoRecompraDias);
    pedidos.push({
      clienteRef: cliente.ref,
      clienteNome: cliente.nome,
      produto,
      dataPedido,
      dataLembrete,
      lembreteStatus: "atendido",
    });
  }

  for (const indice of COM_DOIS_PEDIDOS_ANTIGOS) {
    const cliente = clientesRefs[indice];
    const produto = produtos[(indice + 2) % produtos.length];
    const dataLembrete = somarDias(hoje, -150 - indice * 5);
    const dataPedido = somarDias(dataLembrete, -produto.prazoRecompraDias);
    pedidos.push({
      clienteRef: cliente.ref,
      clienteNome: cliente.nome,
      produto,
      dataPedido,
      dataLembrete,
      lembreteStatus: "atendido",
    });
  }

  for (const pedido of pedidos) {
    const referencia = doc(collection(db, "pedidos"));
    await setDoc(referencia, {
      id: referencia.id,
      clienteId: pedido.clienteRef.id,
      clienteNome: pedido.clienteNome,
      produtoId: pedido.produto.id,
      produtoNome: pedido.produto.nome,
      quantidade: 1,
      dataPedido: pedido.dataPedido,
      dataLembrete: pedido.dataLembrete,
      lembreteStatus: pedido.lembreteStatus,
      demo: true,
    });
  }

  const pendentes = pedidos.filter((pedido) => pedido.lembreteStatus === "pendente");
  const contagemPorClasse = { atrasada: 0, hoje: 0, semana: 0, futuro: 0 };
  for (const pedido of pendentes) {
    contagemPorClasse[classificarLembrete(pedido.dataLembrete, hoje)] += 1;
  }

  console.log(`Clientes criadas: ${clientesRefs.length}`);
  console.log(`Pedidos criados: ${pedidos.length}`);
  console.log(
    `Lembretes pendentes: ${pendentes.length} (atrasadas: ${contagemPorClasse.atrasada}, hoje: ${contagemPorClasse.hoje}, semana: ${contagemPorClasse.semana}, futuros: ${contagemPorClasse.futuro})`,
  );

  process.exit(0);
}

main().catch((erro) => {
  console.error(erro.message);
  process.exit(1);
});
