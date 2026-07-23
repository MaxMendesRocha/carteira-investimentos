"use client";

import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { listarTodosAtivos } from "@/lib/services/carteiraService";
import type { Ativo } from "@/lib/types/ativo";
import { distribuicaoPorClasse } from "@/lib/utils/agregacoes";

const CORES = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"];

export default function GraficoClasse() {
  const [ativos, setAtivos] = useState<Ativo[]>([]);

  useEffect(() => {
    listarTodosAtivos().then(setAtivos);
  }, []);

  const distribuicao = distribuicaoPorClasse(ativos);
  const dados = Object.entries(distribuicao).map(([classe, valor]) => ({
    name: classe,
    value: valor,
  }));

  return (
    <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5">
      <div className="text-sm text-zinc-400 mb-3">Distribuição por classe</div>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={dados} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90}>
            {dados.map((_, index) => (
              <Cell key={index} fill={CORES[index % CORES.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) =>
              Number(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
            }
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}