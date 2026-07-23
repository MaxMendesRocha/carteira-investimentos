import type { Noticia } from "@/lib/types/noticia";

const CORES_IMPACTO: Record<string, string> = {
  "Muito Positivo": "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  Positivo: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  Negativo: "bg-red-500/10 text-red-300 border-red-500/20",
  "Muito Negativo": "bg-red-500/15 text-red-400 border-red-500/30",
};

interface CardNoticiaProps {
  noticia: Noticia;
}

export default function CardNoticia({ noticia }: CardNoticiaProps) {
  return (
    <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-4 flex flex-col gap-2">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-zinc-500">
            {noticia.ticker} • {noticia.tipo}
          </div>
          <div className="font-bold mt-0.5">{noticia.titulo}</div>
        </div>
        <span
          className={`text-[11px] px-2 py-1 rounded-full border shrink-0 ${CORES_IMPACTO[noticia.impacto]}`}
        >
          {noticia.impacto}
        </span>
      </div>
      <p className="text-sm text-zinc-400">{noticia.desc}</p>
      <div className="text-[11px] text-zinc-500">Severidade {noticia.severidade}/5</div>
    </div>
  );
}