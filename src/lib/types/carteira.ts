export type ClasseAtivo = "Ação" | "FII" | "ETF" | "BDR";

export type StatusAtivo = "MANTER" | "ATENÇÃO" | "REAVALIAR" | "POSSÍVEL SAÍDA";

export interface Carteira {
  id: string;
  nome: string;
  objetivo: string;
  cor: string;
}