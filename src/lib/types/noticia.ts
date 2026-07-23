export type ImpactoNoticia = "Muito Positivo" | "Positivo" | "Negativo" | "Muito Negativo";

export interface Noticia {
  id: string;
  ticker: string;
  /** Categoria da notícia: Preço, Fundamentos, Macro, Dividendos, Substituição etc. */
  tipo: string;
  titulo: string;
  desc: string;
  impacto: ImpactoNoticia;
  /** 1 a 5 */
  severidade: number;
}