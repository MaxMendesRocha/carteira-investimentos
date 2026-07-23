import type { Operacao } from "@/lib/types/operacao";
import { operacoesMock } from "@/lib/mock/operacoes.mock";

// Etapa A: mock em memória — operações adicionadas na tela se perdem ao recarregar a página.
// Etapa B: troca o corpo destas funções por chamadas ao Supabase, mantendo as assinaturas.
let operacoes: Operacao[] = [...operacoesMock];

export async function listarOperacoes(): Promise<Operacao[]> {
  return [...operacoes].sort((a, b) => (a.data < b.data ? 1 : -1));
}

export async function listarOperacoesPorCarteira(carteiraId: string): Promise<Operacao[]> {
  const todas = await listarOperacoes();
  return todas.filter((o) => o.carteiraId === carteiraId);
}

export async function adicionarOperacao(operacao: Omit<Operacao, "id">): Promise<Operacao> {
  const nova: Operacao = { ...operacao, id: crypto.randomUUID() };
  operacoes = [...operacoes, nova];
  return nova;
}