import type { StatusAtivo } from "@/lib/types/carteira";

/**
 * Deriva um status a partir do score, como ponto de partida provisório.
 *
 * IMPORTANTE: isso NÃO é a fórmula final. O protótipo original citava
 * "Fundamentos 40% + Notícias 20% + Macro 20% + Tendência 10% + Volatilidade 10%",
 * mas essa composição nunca existiu de fato no código — o score era um
 * número fixo digitado por ativo. A fórmula real (puxando fundamentos,
 * notícias etc.) entra na Etapa C, quando plugarmos dados reais.
 */
export function statusPorScore(score: number): StatusAtivo {
  if (score >= 80) return "MANTER";
  if (score >= 60) return "ATENÇÃO";
  if (score >= 40) return "REAVALIAR";
  return "POSSÍVEL SAÍDA";
}