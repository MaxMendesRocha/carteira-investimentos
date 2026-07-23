import type { Oportunidade } from "@/lib/types/oportunidade";

// Lista estática de demonstração migrada do protótipo original. NÃO é uma recomendação
// real nem resultado de uma triagem — os percentuais de "potencial" são valores fixos
// de exemplo. Serve só para preencher a seção "Oportunidades" do relatório até termos
// uma lógica real (ou decidirmos remover essa seção).
export const oportunidadesMock: Oportunidade[] = [
  { ticker: "BBAS3", nome: "Banco do Brasil", setor: "Bancos", preco: 54.2, potencial: 28, dy: 9.5, risco: "Médio", score: 86 },
  { ticker: "TAEE11", nome: "Taesa", setor: "Elétrica", preco: 36.8, potencial: 22, dy: 10.2, risco: "Baixo", score: 84 },
  { ticker: "XPLG11", nome: "XP Log", setor: "Logística", preco: 102.4, potencial: 18, dy: 9.1, risco: "Baixo", score: 81 },
  { ticker: "WEGE3", nome: "WEG", setor: "Indústria", preco: 45.1, potencial: 35, dy: 2.1, risco: "Médio", score: 79 },
  { ticker: "B3SA3", nome: "B3", setor: "Financeiro", preco: 12.8, potencial: 42, dy: 5.4, risco: "Alto", score: 76 },
];