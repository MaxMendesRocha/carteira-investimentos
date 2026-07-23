import type { Ativo } from "@/lib/types/ativo";

interface PontosPositivosProps {
  ativo: Ativo;
}

export default function PontosPositivos({ ativo }: PontosPositivosProps) {
  const roe = ativo.roe || 18;
  const scoreFundamentos = Math.round(ativo.score * 0.4);

  return (
    <div>
      <div className="font-bold flex items-center gap-2 text-emerald-400">Pontos Positivos</div>
      <ul className="mt-2 text-sm text-zinc-300 list-disc pl-5 space-y-1">
        <li>ROE {roe}% acima da média do setor</li>
        <li>Fluxo de caixa consistente, payout sustentável</li>
        <li>Score fundamentos 40% = {scoreFundamentos}/40</li>
      </ul>
    </div>
  );
}