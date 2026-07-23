import type { Noticia } from "@/lib/types/noticia";

// Dados de demonstração migrados do protótipo original (carteira-v2-completa.html).
export const noticiasMock: Noticia[] = [
  {
    id: "1",
    ticker: "PETR4",
    tipo: "Preço",
    titulo: "PETR4 rompeu topo de 6 meses",
    desc: "Volume 3x acima da média, fluxo estrangeiro positivo. Resistência em R$40.",
    impacto: "Muito Positivo",
    severidade: 4,
  },
  {
    id: "2",
    ticker: "KNRI11",
    tipo: "Fundamentos",
    titulo: "Vacância subiu para 18%",
    desc: "Relatório gerencial indica perda de locatário relevante em SP. DY pode cair.",
    impacto: "Negativo",
    severidade: 3,
  },
  {
    id: "3",
    ticker: "VALE3",
    tipo: "Macro",
    titulo: "Minério recua com China",
    desc: "Contrato futuro -2.1% em Dalian, pode pressionar Vale no curto prazo.",
    impacto: "Negativo",
    severidade: 2,
  },
  {
    id: "4",
    ticker: "ITUB4",
    tipo: "Dividendos",
    titulo: "Itaú anuncia JCP robusto",
    desc: "JCP de R$0.85 por ação, yield de 2.4% no mês.",
    impacto: "Positivo",
    severidade: 3,
  },
  {
    id: "5",
    ticker: "HGLG11",
    tipo: "Substituição",
    titulo: "Trocar KNRI11 por HGLG11?",
    desc: "KNRI11 com vacância alta vs HGLG11 com contratos atípicos longos. Score +18 pts.",
    impacto: "Positivo",
    severidade: 4,
  },
];