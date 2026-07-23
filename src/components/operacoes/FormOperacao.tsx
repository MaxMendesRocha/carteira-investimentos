"use client";

import { useEffect, useState, type FormEvent } from "react";
import { listarCarteiras } from "@/lib/services/carteiraService";
import type { Carteira } from "@/lib/types/carteira";
import type { Operacao } from "@/lib/types/operacao";

interface FormOperacaoProps {
  onAdicionar: (operacao: Omit<Operacao, "id">) => void;
}

const inputClasse =
  "w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600";

export default function FormOperacao({ onAdicionar }: FormOperacaoProps) {
  const [carteiras, setCarteiras] = useState<Carteira[]>([]);
  const [carteiraId, setCarteiraId] = useState("");
  const [ticker, setTicker] = useState("");
  const [tipo, setTipo] = useState<"Compra" | "Venda">("Compra");
  const [data, setData] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [preco, setPreco] = useState("");
  const [taxas, setTaxas] = useState("");

  useEffect(() => {
    listarCarteiras().then((dados) => {
      setCarteiras(dados);
      if (dados[0]) setCarteiraId(dados[0].id);
    });
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!carteiraId || !ticker || !data || !quantidade || !preco) return;

    onAdicionar({
      carteiraId,
      ticker: ticker.toUpperCase(),
      tipo,
      data,
      quantidade: Number(quantidade),
      preco: Number(preco),
      taxas: Number(taxas) || 0,
    });

    setTicker("");
    setData("");
    setQuantidade("");
    setPreco("");
    setTaxas("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
    >
      <div>
        <label className="text-xs text-zinc-500">Carteira</label>
        <select
          value={carteiraId}
          onChange={(e) => setCarteiraId(e.target.value)}
          className={inputClasse}
        >
          {carteiras.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-xs text-zinc-500">Ticker</label>
        <input
          value={ticker}
          onChange={(e) => setTicker(e.target.value)}
          className={inputClasse}
          placeholder="PETR4"
        />
      </div>

      <div>
        <label className="text-xs text-zinc-500">Tipo</label>
        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value as "Compra" | "Venda")}
          className={inputClasse}
        >
          <option value="Compra">Compra</option>
          <option value="Venda">Venda</option>
        </select>
      </div>

      <div>
        <label className="text-xs text-zinc-500">Data</label>
        <input
          type="date"
          value={data}
          onChange={(e) => setData(e.target.value)}
          className={inputClasse}
        />
      </div>

      <div>
        <label className="text-xs text-zinc-500">Quantidade</label>
        <input
          type="number"
          value={quantidade}
          onChange={(e) => setQuantidade(e.target.value)}
          className={inputClasse}
        />
      </div>

      <div>
        <label className="text-xs text-zinc-500">Preço</label>
        <input
          type="number"
          step="0.01"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          className={inputClasse}
        />
      </div>

      <div>
        <label className="text-xs text-zinc-500">Taxas</label>
        <input
          type="number"
          step="0.01"
          value={taxas}
          onChange={(e) => setTaxas(e.target.value)}
          className={inputClasse}
        />
      </div>

      <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-emerald-500 text-zinc-950 font-medium text-sm hover:bg-emerald-400"
        >
          Registrar operação
        </button>
      </div>
    </form>
  );
}