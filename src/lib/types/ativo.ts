import type { ClasseAtivo, StatusAtivo } from "./carteira";

export interface Ativo {
  id: string;
  carteiraId: string;
  ticker: string;
  classe: ClasseAtivo;
  setor: string;
  quantidade: number;
  precoMedio: number;
  precoAtual: number;
  dy: number;
  pl: number;
  roe: number;
  /** Score manual/atual (0-100). A fórmula automática entra na Etapa C. */
  score: number;
  /** Status manual/atual. Cálculo automático entra na Etapa C. */
  status: StatusAtivo;
  /** Indicadores extras que variam por categoria (payout, vacância etc). */
  fundamentos?: Record<string, number | string>;
}