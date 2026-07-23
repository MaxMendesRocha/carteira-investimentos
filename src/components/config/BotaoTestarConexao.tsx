"use client";

import { useState } from "react";

interface BotaoTestarConexaoProps {
  supabaseUrl: string;
  supabaseKey: string;
}

export default function BotaoTestarConexao({ supabaseUrl, supabaseKey }: BotaoTestarConexaoProps) {
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [testando, setTestando] = useState(false);

  async function testarConexao() {
    if (!supabaseUrl) {
      setMensagem("Informe a Supabase URL para testar.");
      return;
    }
    setTestando(true);
    setMensagem(null);
    try {
      const resposta = await fetch(`${supabaseUrl}/rest/v1/`, {
        headers: { apikey: supabaseKey },
      });
      setMensagem(
        resposta.ok
          ? "Conexão com o Supabase OK."
          : `Supabase respondeu ${resposta.status} — confira a anon key.`
      );
    } catch {
      setMensagem("Falha na conexão com o Supabase.");
    } finally {
      setTestando(false);
    }
  }

  return (
    <div>
      <button
        onClick={testarConexao}
        disabled={testando}
        className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm disabled:opacity-50"
      >
        {testando ? "Testando..." : "Testar Conexão Supabase"}
      </button>
      {mensagem && <div className="text-xs text-zinc-400 mt-2">{mensagem}</div>}
    </div>
  );
}