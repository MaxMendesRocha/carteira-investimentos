"use client";

import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { listarTodosAtivos } from "@/lib/services/carteiraService";
import type { Ativo } from "@/lib/types/ativo";
import { distribuicaoPorSetor } from "@/lib/utils/agregacoes";

const CORES = ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ef4444", "#06b6d4", "#ec4899", "#84cc16"];

export default function GraficoSetor() {
  const [ativos, setAtivos] = useState<Ativo[]>([]);

  useEffect(() => {
    listarTodosAtivos().then(setAtivos);
  }, []);

  const distribuicao = distribuicaoPorSetor(ativos);
  const dados = Object.entries(distribuicao).map(([setor, valor]) => ({
    name: setor,
    value: valor,
  }));

  return (
    <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5">
      <div className="text-sm text-zinc-400 mb-3">Distribuição por setor</div>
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