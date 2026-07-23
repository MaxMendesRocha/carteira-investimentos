import type { Provento } from "@/lib/types/provento";
import { proventosMock } from "@/lib/mock/proventos.mock";

export async function listarProventos(): Promise<Provento[]> {
  return proventosMock;
}

export async function listarProventosPorCarteira(carteiraId: string): Promise<Provento[]> {
  const todos = await listarProventos();
  return todos.filter((p) => p.carteiraId === carteiraId);
}