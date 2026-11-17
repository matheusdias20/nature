"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/consultora/AuthProvider";
import MenuPainel from "@/components/consultora/MenuPainel";

export default function LayoutPainel({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { usuario, carregando } = useAuth();

  useEffect(() => {
    if (!carregando && !usuario) {
      router.replace("/login");
    }
  }, [carregando, usuario, router]);

  if (carregando || !usuario) {
    return <div className="min-h-screen bg-creme" />;
  }

  return (
    <div className="area-painel flex min-h-screen flex-col gap-5 bg-creme px-3 pt-3 pb-28 md:p-5 lg:flex-row lg:items-start">
      <MenuPainel />
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
