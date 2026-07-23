"use client";

import { useEffect, useState } from "react";
import { listarAtivosPorCarteira } from "@/lib/services/carteiraService";
import { listarNoticias } from "@/lib/services/newsService";
import type { Ativo } from "@/lib/types/ativo";
import type { Noticia } from "@/lib/types/noticia";
import { patrimonioTotal } from "@/lib/utils/agregacoes";
import CardAtivo from "./CardAtivo";
import ModalAtivo from "@/components/ativo/ModalAtivo";

interface ListaAtivosProps {
  carteiraId: string;
}

export default function ListaAtivos({ carteiraId }: ListaAtivosProps) {
  const [ativos, setAtivos] = useState<Ativo[]>([]);
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [ativoSelecionado, setAtivoSelecionado] = useState<Ativo | null>(null);

  useEffect(() => {
    setCarregando(true);
    Promise.all([listarAtivosPorCarteira(carteiraId), listarNoticias()]).then(
      ([dadosAtivos, dadosNoticias]) => {
        setAtivos(dadosAtivos);
        setNoticias(dadosNoticias);
        setCarregando(false);
      }
    );
  }, [carteiraId]);

  if (carregando) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl bg-zinc-900 border border-zinc-800 p-4 h-40 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (ativos.length === 0) {
    return <div className="text-zinc-500 text-sm">Nenhum ativo nesta carteira ainda.</div>;
  }

  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ativos.map((ativo) => (
          <CardAtivo key={ativo.id} ativo={ativo} onClick={() => setAtivoSelecionado(ativo)} />
        ))}
      </div>
      <ModalAtivo
        ativo={ativoSelecionado}
        valorTotalCarteira={patrimonioTotal(ativos)}
        noticias={noticias}
        onFechar={() => setAtivoSelecionado(null)}
      />
    </>
  );
}