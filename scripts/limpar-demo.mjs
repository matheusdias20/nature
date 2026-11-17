import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import {
  collection,
  getDocs,
  getFirestore,
  query,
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

const TAMANHO_LOTE = 400;

async function apagarDemo(db, colecao) {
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

  return referencias.length;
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

  const pedidosApagados = await apagarDemo(db, "pedidos");
  const clientesApagadas = await apagarDemo(db, "clientes");

  console.log(`Pedidos de demonstração apagados: ${pedidosApagados}`);
  console.log(`Clientes de demonstração apagadas: ${clientesApagadas}`);
  console.log(`Total: ${pedidosApagados + clientesApagadas}`);

  process.exit(0);
}

main().catch((erro) => {
  console.error(erro.message);
  process.exit(1);
});
