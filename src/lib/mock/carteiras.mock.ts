import type { Carteira } from "@/lib/types/carteira";

// Dados de demonstração migrados do protótipo original (carteira-v2-completa.html).
// Servem só para validar telas na Etapa A. Na Etapa B isso é substituído por dados reais do Supabase.
export const carteirasMock: Carteira[] = [
  { id: "1", nome: "Principal", objetivo: "Crescimento + Dividendos", cor: "#10b981" },
  { id: "2", nome: "Aposentadoria", objetivo: "Longo prazo 20 anos", cor: "#3b82f6" },
  { id: "3", nome: "Dividendos", objetivo: "Renda passiva mensal", cor: "#f59e0b" },
  { id: "4", nome: "Crescimento", objetivo: "Tech e exterior", cor: "#8b5cf6" },
];