"use client";

import { useAuth } from "@/components/consultora/AuthProvider";

export default function PaginaPainel() {
  const { usuario } = useAuth();

  return (
    <div className="flex flex-col gap-4">
      <h1 className="m-0 font-titulo text-3xl font-normal text-salvia">
        Painel da semana
      </h1>
      <p className="m-0 text-texto-secundario">{usuario?.email}</p>
    </div>
  );
}
