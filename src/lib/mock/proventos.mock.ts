import type { Provento } from "@/lib/types/provento";

// Dados de demonstração migrados do protótipo original (carteira-v2-completa.html).
export const proventosMock: Provento[] = [
  { id: "1", carteiraId: "1", ticker: "PETR4", tipo: "Dividendo", dataCom: "2024-02-15", dataPagamento: "2024-03-10", valor: 1.2, quantidadeBase: 300 },
  { id: "2", carteiraId: "1", ticker: "HGLG11", tipo: "Rendimento", dataCom: "2024-03-15", dataPagamento: "2024-03-28", valor: 1.1, quantidadeBase: 80 },
  { id: "3", carteiraId: "1", ticker: "KNCR11", tipo: "Rendimento", dataCom: "2024-03-15", dataPagamento: "2024-03-29", valor: 0.95, quantidadeBase: 60 },
  { id: "4", carteiraId: "1", ticker: "ITUB4", tipo: "JCP", dataCom: "2024-04-01", dataPagamento: "2024-04-20", valor: 0.42, quantidadeBase: 400 },
];