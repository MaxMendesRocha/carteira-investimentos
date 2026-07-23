import Modal from "@/components/ui/Modal";
import type { Ativo } from "@/lib/types/ativo";
import type { Noticia } from "@/lib/types/noticia";
import PontosPositivos from "./PontosPositivos";
import PontosAtencao from "./PontosAtencao";

const CORES_STATUS: Record<string, string> = {
  MANTER: "bg-emerald-500/15 text-emerald-400",
  "ATENÇÃO": "bg-amber-500/15 text-amber-400",
  REAVALIAR: "bg-orange-500/15 text-orange-400",
  "POSSÍVEL SAÍDA": "bg-red-500/15 text-red-400",
};

interface ModalAtivoProps {
  ativo: Ativo | null;
  valorTotalCarteira: number;
  noticias: Noticia[];
  onFechar: () => void;
}

export default function ModalAtivo({ ativo, valorTotalCarteira, noticias, onFechar }: ModalAtivoProps) {
  if (!ativo) return null;

  const noticiasDoAtivo = noticias.filter((n) => n.ticker === ativo.ticker).slice(0, 2);

  return (
    <Modal
      aberto={!!ativo}
      onFechar={onFechar}
      titulo={
        <div>
          <div className="text-[11px] mono tracking-widest text-zinc-500">DOCUMENTO • ANÁLISE</div>
          <div className="text-2xl font-black mono">
            {ativo.ticker}{" "}
            <span className={`ml-2 px-2.5 py-1 rounded-full text-[11px] ${CORES_STATUS[ativo.status]}`}>
              {ativo.status}
            </span>
          </div>
        </div>
      }
    >
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-3">
          <div className="mono text-[11px] text-zinc-500">SCORE</div>
          <div className="text-2xl font-bold">{ativo.score}/100</div>
        </div>
        <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-3">
          <div className="mono text-[11px] text-zinc-500">P/L</div>
          <div className="text-xl font-bold mono">{ativo.pl || "-"}</div>
        </div>
        <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-3">
          <div className="mono text-[11px] text-zinc-500">DY</div>
          <div className="text-xl font-bold mono">{ativo.dy}%</div>
        </div>
      </div>

      <PontosPositivos ativo={ativo} />
      <PontosAtencao ativo={ativo} valorTotalCarteira={valorTotalCarteira} />

      <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-4">
        <div className="font-bold text-sm">Notícias & Alertas</div>
        <div className="text-xs text-zinc-400 mt-2">
          {noticiasDoAtivo.length > 0
            ? noticiasDoAtivo.map((n) => n.titulo).join(" • ")
            : "Nenhum alerta crítico no radar"}
        </div>
      </div>

      <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-4">
        <div className="font-bold text-sm">Monitoramento</div>
        <div className="text-xs text-zinc-400 mt-2 leading-relaxed">
          Alvo: manter se score maior que 75 e DY dentro do histórico. Reavaliar se cair abaixo de
          60 ou vacância maior que 20% (FIIs). Plano: rebalancear trimestralmente.
        </div>
      </div>

      <div className="text-[11px] text-zinc-500 leading-relaxed border-t border-zinc-800 pt-4">
        Disclaimer: Este documento é educacional e não constitui recomendação de investimento.
        Decisões devem considerar perfil de risco e orientação profissional.
      </div>
    </Modal>
  );
}