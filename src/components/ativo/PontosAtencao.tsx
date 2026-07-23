import type { Ativo } from "@/lib/types/ativo";
import { valorAtual } from "@/lib/utils/agregacoes";

interface PontosAtencaoProps {
  ativo: Ativo;
  /** Patrimônio total da carteira à qual este ativo pertence (para calcular concentração). */
  valorTotalCarteira: number;
}

export default function PontosAtencao({ ativo, valorTotalCarteira }: PontosAtencaoProps) {
  const concentracao =
    valorTotalCarteira === 0 ? 0 : (valorAtual(ativo) / valorTotalCarteira) * 100;

  return (
    <div>
      <div className="font-bold flex items-center gap-2 text-amber-400">Pontos de Atenção</div>
      <ul className="mt-2 text-sm text-zinc-300 list-disc pl-5 space-y-1">
        <li>Setor {ativo.setor} sensível a macro</li>
        <li>Concentração: {concentracao.toFixed(1)}% da carteira ativa</li>
        <li>Volatilidade 10% do score = monitorar</li>
      </ul>
    </div>
  );
}