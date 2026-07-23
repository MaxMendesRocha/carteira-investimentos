export type TipoProvento = "Dividendo" | "JCP" | "Rendimento";

export interface Provento {
  id: string;
  carteiraId: string;
  ticker: string;
  tipo: TipoProvento;
  /** Datas no formato ISO (YYYY-MM-DD) */
  dataCom: string;
  dataPagamento: string;
  valor: number;
  quantidadeBase: number;
}