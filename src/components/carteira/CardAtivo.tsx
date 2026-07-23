import type { Ativo } from "@/lib/types/ativo";
import { valorAtual, rentabilidadePercentual } from "@/lib/utils/agregacoes";

const CORES_STATUS: Record<string, string> = {
  MANTER: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  "ATENÇÃO": "bg-amber-500/15 text-amber-400 border-amber-500/30",
  REAVALIAR: "bg-orange-500/15 text-orange-400 border-orange-500/30",
  "POSSÍVEL SAÍDA": "bg-red-500/15 text-red-400 border-red-500/30",
};

const formatoMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

interface CardAtivoProps {
  ativo: Ativo;
  onClick?: () => void;
}

export default function CardAtivo({ ativo, onClick }: CardAtivoProps) {
  const valor = valorAtual(ativo);
  const rentabilidade = rentabilidadePercentual(ativo);

  return (
    <div
      onClick={onClick}
      className="rounded-2xl bg-zinc-900 border border-zinc-800 p-4 flex flex-col gap-2 cursor-pointer hover:border-zinc-600 transition-colors"
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="font-bold text-lg">{ativo.ticker}</div>
          <div className="text-xs text-zinc-500">
            {ativo.classe} • {ativo.setor}
          </div>
        </div>
        <span className={`text-[11px] px-2 py-1 rounded-full border ${CORES_STATUS[ativo.status]}`}>
          {ativo.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm mt-2">
        <div>
          <div className="text-zinc-500 text-xs">Quantidade</div>
          <div className="mono">{ativo.quantidade}</div>
        </div>
        <div>
          <div className="text-zinc-500 text-xs">Preço médio</div>
          <div className="mono">{formatoMoeda.format(ativo.precoMedio)}</div>
        </div>
        <div>
          <div className="text-zinc-500 text-xs">Preço atual</div>
          <div className="mono">{formatoMoeda.format(ativo.precoAtual)}</div>
        </div>
        <div>
          <div className="text-zinc-500 text-xs">Valor atual</div>
          <div className="mono">{formatoMoeda.format(valor)}</div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-2 pt-2 border-t border-zinc-800">
        <span className={rentabilidade >= 0 ? "text-emerald-400 text-sm" : "text-red-400 text-sm"}>
          {rentabilidade >= 0 ? "▲" : "▼"} {rentabilidade.toFixed(2)}%
        </span>
        <span className="text-xs text-zinc-500">Score {ativo.score}/100</span>
      </div>
    </div>
  );
}