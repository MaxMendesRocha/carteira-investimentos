export interface Oportunidade {
  ticker: string;
  nome: string;
  setor: string;
  preco: number;
  /**
   * Percentual de valorização exibido. No protótipo original isso era um valor
   * estático de demonstração, não uma previsão real — mantido assim aqui.
   */
  potencial: number;
  dy: number;
  risco: "Baixo" | "Médio" | "Alto";
  score: number;
}