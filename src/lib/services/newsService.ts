import type { Noticia } from "@/lib/types/noticia";
import { noticiasMock } from "@/lib/mock/noticias.mock";

// Etapa A: lê do mock em memória.
// Etapa C: troca por integração real de notícias, mantendo as assinaturas.

export async function listarNoticias(): Promise<Noticia[]> {
  return [...noticiasMock].sort((a, b) => b.severidade - a.severidade);
}

export async function listarNoticiasPorTicker(ticker: string): Promise<Noticia[]> {
  const todas = await listarNoticias();
  return todas.filter((n) => n.ticker === ticker);
}