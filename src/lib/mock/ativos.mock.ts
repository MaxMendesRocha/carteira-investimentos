import type { Ativo } from "@/lib/types/ativo";

// Dados de demonstração migrados do protótipo original (carteira-v2-completa.html).
// Servem só para validar telas na Etapa A. Na Etapa B isso é substituído por dados reais do Supabase.
export const ativosMock: Ativo[] = [
  // Carteira 1 - Principal
  { id: "1-PETR4", carteiraId: "1", ticker: "PETR4", classe: "Ação", setor: "Petróleo", quantidade: 300, precoMedio: 32.5, precoAtual: 38.2, dy: 12.4, pl: 4.2, roe: 22, score: 82, status: "MANTER" },
  { id: "1-VALE3", carteiraId: "1", ticker: "VALE3", classe: "Ação", setor: "Mineração", quantidade: 200, precoMedio: 65.1, precoAtual: 62.8, dy: 9.1, pl: 5.1, roe: 18, score: 74, status: "ATENÇÃO" },
  { id: "1-ITUB4", carteiraId: "1", ticker: "ITUB4", classe: "Ação", setor: "Bancos", quantidade: 400, precoMedio: 31, precoAtual: 34.9, dy: 7.2, pl: 8.3, roe: 19, score: 88, status: "MANTER" },
  { id: "1-HGLG11", carteiraId: "1", ticker: "HGLG11", classe: "FII", setor: "Logística", quantidade: 80, precoMedio: 165, precoAtual: 172.5, dy: 8.2, pl: 0, roe: 0, score: 79, status: "MANTER" },
  { id: "1-KNRI11", carteiraId: "1", ticker: "KNRI11", classe: "FII", setor: "Lajes", quantidade: 50, precoMedio: 155, precoAtual: 148.2, dy: 6.9, pl: 0, roe: 0, score: 61, status: "REAVALIAR" },
  { id: "1-KNCR11", carteiraId: "1", ticker: "KNCR11", classe: "FII", setor: "Papel", quantidade: 60, precoMedio: 102, precoAtual: 105.4, dy: 10.1, pl: 0, roe: 0, score: 84, status: "MANTER" },
  { id: "1-IVVB11", carteiraId: "1", ticker: "IVVB11", classe: "ETF", setor: "ETF Exterior", quantidade: 100, precoMedio: 245, precoAtual: 298.7, dy: 1.2, pl: 0, roe: 0, score: 90, status: "MANTER" },
  { id: "1-AAPL34", carteiraId: "1", ticker: "AAPL34", classe: "BDR", setor: "Tecnologia", quantidade: 70, precoMedio: 68, precoAtual: 84.3, dy: 0.6, pl: 28, roe: 26, score: 77, status: "ATENÇÃO" },

  // Carteira 2 - Aposentadoria
  { id: "2-ITUB4", carteiraId: "2", ticker: "ITUB4", classe: "Ação", setor: "Bancos", quantidade: 500, precoMedio: 30, precoAtual: 34.9, dy: 7.2, pl: 8.3, roe: 19, score: 88, status: "MANTER" },
  { id: "2-KNCR11", carteiraId: "2", ticker: "KNCR11", classe: "FII", setor: "Papel", quantidade: 120, precoMedio: 100, precoAtual: 105.4, dy: 10.1, pl: 0, roe: 0, score: 84, status: "MANTER" },

  // Carteira 3 - Dividendos
  { id: "3-PETR4", carteiraId: "3", ticker: "PETR4", classe: "Ação", setor: "Petróleo", quantidade: 600, precoMedio: 33, precoAtual: 38.2, dy: 12.4, pl: 4.2, roe: 22, score: 82, status: "MANTER" },
  { id: "3-HGLG11", carteiraId: "3", ticker: "HGLG11", classe: "FII", setor: "Logística", quantidade: 100, precoMedio: 160, precoAtual: 172.5, dy: 8.2, pl: 0, roe: 0, score: 79, status: "MANTER" },

  // Carteira 4 - Crescimento
  { id: "4-IVVB11", carteiraId: "4", ticker: "IVVB11", classe: "ETF", setor: "ETF Exterior", quantidade: 200, precoMedio: 250, precoAtual: 298.7, dy: 1.2, pl: 0, roe: 0, score: 90, status: "MANTER" },
  { id: "4-AAPL34", carteiraId: "4", ticker: "AAPL34", classe: "BDR", setor: "Tecnologia", quantidade: 150, precoMedio: 70, precoAtual: 84.3, dy: 0.6, pl: 28, roe: 26, score: 77, status: "MANTER" },
];