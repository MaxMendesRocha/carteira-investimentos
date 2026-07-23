import type { Ativo } from "@/lib/types/ativo";

export function valorAtual(ativo: Ativo): number {
  return ativo.quantidade * ativo.precoAtual;
}

export function valorInvestido(ativo: Ativo): number {
  return ativo.quantidade * ativo.precoMedio;
}

export function rentabilidadePercentual(ativo: Ativo): number {
  const investido = valorInvestido(ativo);
  if (investido === 0) return 0;
  return ((valorAtual(ativo) - investido) / investido) * 100;
}

export function patrimonioTotal(ativos: Ativo[]): number {
  return ativos.reduce((total, a) => total + valorAtual(a), 0);
}

export function distribuicaoPorSetor(ativos: Ativo[]): Record<string, number> {
  return ativos.reduce<Record<string, number>>((acc, a) => {
    acc[a.setor] = (acc[a.setor] ?? 0) + valorAtual(a);
    return acc;
  }, {});
}

export function distribuicaoPorClasse(ativos: Ativo[]): Record<string, number> {
  return ativos.reduce<Record<string, number>>((acc, a) => {
    acc[a.classe] = (acc[a.classe] ?? 0) + valorAtual(a);
    return acc;
  }, {});
}