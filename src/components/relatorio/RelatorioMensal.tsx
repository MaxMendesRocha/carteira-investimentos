"use client";

import { useEffect, useState } from "react";
import { buscarCarteiraPorId, listarAtivosPorCarteira } from "@/lib/services/carteiraService";
import { listarProventosPorCarteira } from "@/lib/services/proventoService";
import { listarNoticias } from "@/lib/services/newsService";
import { oportunidadesMock } from "@/lib/mock/oportunidades.mock";
import type { Carteira } from "@/lib/types/carteira";
import type { Ativo } from "@/lib/types/ativo";
import type { Provento } from "@/lib/types/provento";
import type { Noticia } from "@/lib/types/noticia";
import { patrimonioTotal, valorInvestido } from "@/lib/utils/agregacoes";

interface RelatorioMensalProps {
  carteiraId: string;
}

const formatoMoeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export default function RelatorioMensal({ carteiraId }: RelatorioMensalProps) {
  const [carteira, setCarteira] = useState<Carteira | null>(null);
  const [ativos, setAtivos] = useState<Ativo[]>([]);
  const [proventos, setProventos] = useState<Provento[]>([]);
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    setCarregando(true);
    Promise.all([
      buscarCarteiraPorId(carteiraId),
      listarAtivosPorCarteira(carteiraId),
      listarProventosPorCarteira(carteiraId),
      listarNoticias(),
    ]).then(([dadosCarteira, dadosAtivos, dadosProventos, dadosNoticias]) => {
      setCarteira(dadosCarteira ?? null);
      setAtivos(dadosAtivos);
      setProventos(dadosProventos);
      setNoticias(dadosNoticias);
      setCarregando(false);
    });
  }, [carteiraId]);

  if (carregando) {
    return (
      <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 animate-pulse h-64" />
    );
  }

  if (!carteira || ativos.length === 0) {
    return (
      <div className="text-zinc-500 text-sm">Sem dados suficientes para gerar o relatório.</div>
    );
  }

  const patrimonio = patrimonioTotal(ativos);
  const investido = ativos.reduce((total, a) => total + valorInvestido(a), 0);
  const rentabilidade = investido === 0 ? 0 : ((patrimonio - investido) / investido) * 100;
  const setores = new Set(ativos.map((a) => a.setor));
  const scoreMedio = Math.round(ativos.reduce((total, a) => total + a.score, 0) / ativos.length);
  const proventosAcumulados = proventos.reduce(
    (total, p) => total + p.valor * p.quantidadeBase,
    0
  );

  const porStatus = (status: string) =>
    ativos.filter((a) => a.status === status).map((a) => a.ticker);

  return (
    <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden">
      <div className="p-6 border-b border-zinc-800">
        <div className="mono text-[11px] tracking-widest text-zinc-500">
          RELATÓRIO MENSAL • {new Date().toLocaleDateString("pt-BR")}
        </div>
        <div className="text-2xl font-black mt-1">
          Carteira {carteira.nome} • Patrimônio {formatoMoeda.format(patrimonio)}
        </div>
        <div className="text-sm text-zinc-400 mt-1">
          {carteira.objetivo} • Nota {scoreMedio}/100 • Rent {rentabilidade.toFixed(1)}%
        </div>
      </div>

      <div className="p-6 space-y-6 text-sm leading-relaxed">
        <section>
          <h4 className="font-black">1. Resumo Executivo</h4>
          <p className="mt-1 text-zinc-300">
            Carteira com {ativos.length} ativos, diversificada em {setores.size} setores.
            Patrimônio de {formatoMoeda.format(patrimonio)} com rentabilidade de{" "}
            {rentabilidade.toFixed(1)}% sobre custo. Proventos acumulados{" "}
            {formatoMoeda.format(proventosAcumulados)}. Score médio {scoreMedio}/100.
          </p>
        </section>

        <section>
          <h4 className="font-black">2. Mantidos (MANTER)</h4>
          <p className="mt-1 text-zinc-300">
            {porStatus("MANTER").join(", ") || "Nenhum"} — fundamentos sólidos, DY dentro do
            esperado.
          </p>
        </section>

        <section>
          <h4 className="font-black">3. Atenção</h4>
          <p className="mt-1 text-zinc-300">
            {ativos
              .filter((a) => a.status === "ATENÇÃO")
              .map((a) => `${a.ticker} (${a.setor})`)
              .join(", ") || "Nenhum em atenção"}{" "}
            — monitorar macro e notícias.
          </p>
        </section>

        <section>
          <h4 className="font-black">4. Reavaliação</h4>
          <p className="mt-1 text-zinc-300">
            {porStatus("REAVALIAR").join(", ") || "Nenhum"} — avaliar substituição inteligente.
          </p>
        </section>

        <section>
          <h4 className="font-black">5. Possíveis Saídas</h4>
          <p className="mt-1 text-zinc-300">{porStatus("POSSÍVEL SAÍDA").join(", ") || "Nenhum"}</p>
        </section>

        <section>
          <h4 className="font-black">6. Alertas do Radar</h4>
          <ul className="mt-1 list-disc pl-5 text-zinc-300">
            {noticias.slice(0, 4).map((n) => (
              <li key={n.id}>
                <b>{n.ticker}</b> — {n.titulo} [{n.impacto}]
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h4 className="font-black">7. Oportunidades</h4>
          <p className="mt-1 text-zinc-300">
            {oportunidadesMock
              .slice(0, 3)
              .map((o) => `${o.ticker} +${o.potencial}%`)
              .join(", ")}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Lista estática de demonstração — não é uma recomendação real, entra revisão na Etapa
            C.
          </p>
        </section>
      </div>
    </div>
  );
}