import type { Operacao } from "@/lib/types/operacao";

// Dados de demonstração migrados do protótipo original (carteira-v2-completa.html).
export const operacoesMock: Operacao[] = [
  { id: "1", carteiraId: "1", ticker: "PETR4", tipo: "Compra", data: "2024-01-10", quantidade: 100, preco: 31.2, taxas: 4.5 },
  { id: "2", carteiraId: "1", ticker: "PETR4", tipo: "Compra", data: "2024-02-15", quantidade: 200, preco: 33.1, taxas: 6.2 },
  { id: "3", carteiraId: "1", ticker: "VALE3", tipo: "Compra", data: "2024-03-20", quantidade: 200, preco: 65.1, taxas: 8 },
  { id: "4", carteiraId: "1", ticker: "PETR4", tipo: "Venda", data: "2024-08-10", quantidade: 50, preco: 38.5, taxas: 5.1 },
  { id: "5", carteiraId: "1", ticker: "ITUB4", tipo: "Compra", data: "2024-11-05", quantidade: 400, preco: 31, taxas: 7 },
];