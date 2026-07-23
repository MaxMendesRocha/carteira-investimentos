export type TipoOperacao = "Compra" | "Venda";

export interface Operacao {
  id: string;
  carteiraId: string;
  ticker: string;
  tipo: TipoOperacao;
  /** Data no formato ISO (YYYY-MM-DD) */
  data: string;
  quantidade: number;
  preco: number;
  taxas: number;
}