"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/components/consultora/AuthProvider";
import Button from "@/components/Button";

export default function Painel() {
  const router = useRouter();
  const { usuario, carregando } = useAuth();

  useEffect(() => {
    if (!carregando && !usuario) {
      router.replace("/login");
    }
  }, [carregando, usuario, router]);

  async function sair() {
    await signOut(auth);
    router.push("/login");
  }

  if (carregando || !usuario) {
    return <div className="min-h-screen bg-creme" />;
  }

  return (
    <div className="flex min-h-screen flex-col gap-4 bg-creme p-10">
      <h1 className="m-0 font-titulo text-3xl font-normal text-salvia">
        Painel da semana
      </h1>
      <p className="m-0 text-texto-secundario">{usuario.email}</p>
      <Button
        onClick={sair}
        variante="contorno"
        className="min-h-12 self-start rounded-full px-6"
      >
        Sair
      </Button>
    </div>
  );
}
