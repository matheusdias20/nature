import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { doc, getFirestore, setDoc } from "firebase/firestore";

const configuracaoFirebase = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const produtos = [
  {
    id: "creme-facial-calendula",
    nome: "Creme Facial Calêndula",
    preco: 69.9,
    prazoRecompraDias: 45,
    ativo: true,
  },
  {
    id: "serum-camomila",
    nome: "Sérum de Camomila",
    preco: 79.9,
    prazoRecompraDias: 45,
    ativo: true,
  },
  {
    id: "hidratante-karite",
    nome: "Hidratante Corporal Karité",
    preco: 54.9,
    prazoRecompraDias: 60,
    ativo: true,
  },
  {
    id: "sabonete-aveia",
    nome: "Sabonete de Aveia",
    preco: 24.9,
    prazoRecompraDias: 30,
    ativo: true,
  },
  {
    id: "oleo-amendoas",
    nome: "Óleo de Amêndoas",
    preco: 49.9,
    prazoRecompraDias: 45,
    ativo: true,
  },
];

async function main() {
  const app = initializeApp(configuracaoFirebase);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await signInWithEmailAndPassword(
    auth,
    process.env.SEED_EMAIL,
    process.env.SEED_PASSWORD,
  );

  for (const produto of produtos) {
    const { id, ...dados } = produto;
    await setDoc(doc(db, "produtos", id), { id, ...dados });
    console.log(`Produto gravado: ${id}`);
  }

  process.exit(0);
}

main().catch((erro) => {
  console.error(erro.message);
  process.exit(1);
});
