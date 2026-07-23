"use client";

import { useEffect, useState } from "react";
import { listarCarteiras } from "@/lib/services/carteiraService";
import type { Carteira } from "@/lib/types/carteira";
import RelatorioMensal from "@/components/relatorio/RelatorioMensal";

export default function RelatorioPage() {
  const [carteiras, setCarteiras] = useState<Carteira[]>([]);
  const [carteiraId, setCarteiraId] = useState("1");

  useEffect(() => {
    listarCarteiras().then(setCarteiras);
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Relatório</h1>
        <select
          value={carteiraId}
          onChange={(e) => setCarteiraId(e.target.value)}
          className="rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-2 text-sm"
        >
          {carteiras.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </select>
      </div>
      <RelatorioMensal carteiraId={carteiraId} />
    </main>
  );
}
