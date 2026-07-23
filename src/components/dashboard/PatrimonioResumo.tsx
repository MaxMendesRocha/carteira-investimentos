"use client";

import { useEffect, useState } from "react";
import { listarTodosAtivos } from "@/lib/services/carteiraService";
import type { Ativo } from "@/lib/types/ativo";
import { patrimonioTotal, valorInvestido } from "@/lib/utils/agregacoes";

export default function PatrimonioResumo() {
  const [ativos, setAtivos] = useState<Ativo[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    listarTodosAtivos().then((dados) => {
      setAtivos(dados);
      setCarregando(false);
    });
  }, []);

  if (carregando) {
    return (
      <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 animate-pulse h-28" />
    );
  }

  const patrimonio = patrimonioTotal(ativos);
  const investido = ativos.reduce((total, a) => total + valorInvestido(a), 0);
  const rentabilidade = investido === 0 ? 0 : ((patrimonio - investido) / investido) * 100;

  const formatoMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5">
      <div className="text-sm text-zinc-400">Patrimônio total</div>
      <div className="text-3xl font-bold mt-1 text-zinc-50">
        {formatoMoeda.format(patrimonio)}
      </div>
      <div className="flex items-center gap-4 mt-3 text-sm">
        <span className="text-zinc-400">Investido: {formatoMoeda.format(investido)}</span>
        <span className={rentabilidade >= 0 ? "text-emerald-400" : "text-red-400"}>
          {rentabilidade >= 0 ? "▲" : "▼"} {rentabilidade.toFixed(2)}%
        </span>
      </div>
    </div>
  );
}