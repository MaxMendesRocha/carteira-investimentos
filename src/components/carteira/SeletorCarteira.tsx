"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { listarCarteiras } from "@/lib/services/carteiraService";
import type { Carteira } from "@/lib/types/carteira";

interface SeletorCarteiraProps {
  carteiraAtivaId: string;
}

export default function SeletorCarteira({ carteiraAtivaId }: SeletorCarteiraProps) {
  const [carteiras, setCarteiras] = useState<Carteira[]>([]);

  useEffect(() => {
    listarCarteiras().then(setCarteiras);
  }, []);

  return (
    <div className="flex flex-wrap gap-2">
      {carteiras.map((c) => {
        const ativa = c.id === carteiraAtivaId;
        return (
          <Link
            key={c.id}
            href={`/carteira/${c.id}`}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${
              ativa
                ? "border-transparent text-zinc-950"
                : "border-zinc-800 text-zinc-300 hover:border-zinc-600"
            }`}
            style={ativa ? { backgroundColor: c.cor } : undefined}
          >
            {c.nome}
          </Link>
        );
      })}
    </div>
  );
}