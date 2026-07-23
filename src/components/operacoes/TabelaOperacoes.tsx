import type { Operacao } from "@/lib/types/operacao";

const formatoMoeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const formatoData = new Intl.DateTimeFormat("pt-BR");

interface TabelaOperacoesProps {
  operacoes: Operacao[];
}

export default function TabelaOperacoes({ operacoes }: TabelaOperacoesProps) {
  if (operacoes.length === 0) {
    return <div className="text-zinc-500 text-sm">Nenhuma operação registrada ainda.</div>;
  }

  return (
    <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-zinc-500 text-xs border-b border-zinc-800">
            <th className="p-3">Data</th>
            <th className="p-3">Ticker</th>
            <th className="p-3">Tipo</th>
            <th className="p-3 text-right">Qtd</th>
            <th className="p-3 text-right">Preço</th>
            <th className="p-3 text-right">Taxas</th>
            <th className="p-3 text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {operacoes.map((op) => {
            const total = op.quantidade * op.preco + (op.tipo === "Compra" ? op.taxas : -op.taxas);
            return (
              <tr key={op.id} className="border-b border-zinc-800/60 last:border-0">
                <td className="p-3 mono">{formatoData.format(new Date(op.data))}</td>
                <td className="p-3 font-medium">{op.ticker}</td>
                <td className="p-3">
                  <span className={op.tipo === "Compra" ? "text-emerald-400" : "text-red-400"}>
                    {op.tipo}
                  </span>
                </td>
                <td className="p-3 text-right mono">{op.quantidade}</td>
                <td className="p-3 text-right mono">{formatoMoeda.format(op.preco)}</td>
                <td className="p-3 text-right mono">{formatoMoeda.format(op.taxas)}</td>
                <td className="p-3 text-right mono">{formatoMoeda.format(total)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}