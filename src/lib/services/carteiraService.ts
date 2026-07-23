import type { Carteira } from "@/lib/types/carteira";
import type { Ativo } from "@/lib/types/ativo";
import { carteirasMock } from "@/lib/mock/carteiras.mock";
import { ativosMock } from "@/lib/mock/ativos.mock";

// Etapa A: lê do mock em memória.
// Etapa B: troca o corpo destas funções por chamadas ao Supabase,
// mantendo as mesmas assinaturas para não quebrar os componentes que já vão consumir isso.

export async function listarCarteiras(): Promise<Carteira[]> {
  return carteirasMock;
}

export async function buscarCarteiraPorId(id: string): Promise<Carteira | undefined> {
  return carteirasMock.find((c) => c.id === id);
}

export async function listarAtivosPorCarteira(carteiraId: string): Promise<Ativo[]> {
  return ativosMock.filter((a) => a.carteiraId === carteiraId);
}

export async function listarTodosAtivos(): Promise<Ativo[]> {
  return ativosMock;
}