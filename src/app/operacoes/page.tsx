"use client";

import { useEffect, useState } from "react";
import FormOperacao from "@/components/operacoes/FormOperacao";
import TabelaOperacoes from "@/components/operacoes/TabelaOperacoes";
import { listarOperacoes, adicionarOperacao } from "@/lib/services/operacaoService";
import type { Operacao } from "@/lib/types/operacao";

export default function OperacoesPage() {
  const [operacoes, setOperacoes] = useState<Operacao[]>([]);

  useEffect(() => {
    listarOperacoes().then(setOperacoes);
  }, []);

  async function handleAdicionar(nova: Omit<Operacao, "id">) {
    await adicionarOperacao(nova);
    listarOperacoes().then(setOperacoes);
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 p-6 space-y-6">
      <h1 className="text-2xl font-bold">Operações</h1>
      <FormOperacao onAdicionar={handleAdicionar} />
      <TabelaOperacoes operacoes={operacoes} />
    </main>
  );
}