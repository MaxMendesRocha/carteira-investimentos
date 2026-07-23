"use client";

import { useEffect, useState } from "react";
import { listarNoticias } from "@/lib/services/newsService";
import type { Noticia } from "@/lib/types/noticia";
import CardNoticia from "./CardNoticia";

export default function ListaAlertas() {
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    listarNoticias().then((dados) => {
      setNoticias(dados);
      setCarregando(false);
    });
  }, []);

  if (carregando) {
    return (
      <div className="grid md:grid-cols-2 gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl bg-zinc-900 border border-zinc-800 p-4 h-28 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (noticias.length === 0) {
    return <div className="text-zinc-500 text-sm">Nenhum alerta no radar.</div>;
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {noticias.map((noticia) => (
        <CardNoticia key={noticia.id} noticia={noticia} />
      ))}
    </div>
  );
}