"use client";

import { useEffect, useState } from "react";
import { carregarConfig, salvarConfig } from "@/lib/services/configService";
import type { ConfigApp } from "@/lib/types/config";
import FormConfigBrapi from "@/components/config/FormConfigBrapi";
import FormConfigSupabase from "@/components/config/FormConfigSupabase";
import BotaoTestarConexao from "@/components/config/BotaoTestarConexao";

export default function ConfigPage() {
  const [config, setConfig] = useState<ConfigApp>({
    brapiToken: "",
    supabaseUrl: "",
    supabaseKey: "",
  });
  const [salvo, setSalvo] = useState(false);

  useEffect(() => {
    setConfig(carregarConfig());
  }, []);

  function handleSalvar() {
    salvarConfig(config);
    setSalvo(true);
    setTimeout(() => setSalvo(false), 2000);
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 p-6 space-y-6">
      <h1 className="text-2xl font-bold">Config</h1>

      <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 space-y-4">
        <FormConfigBrapi
          valor={config.brapiToken}
          onChange={(v) => setConfig({ ...config, brapiToken: v })}
        />
        <FormConfigSupabase
          url={config.supabaseUrl}
          chave={config.supabaseKey}
          onChangeUrl={(v) => setConfig({ ...config, supabaseUrl: v })}
          onChangeChave={(v) => setConfig({ ...config, supabaseKey: v })}
        />

        <div className="flex flex-wrap gap-3 items-center pt-2">
          <button
            onClick={handleSalvar}
            className="px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-medium text-sm hover:bg-emerald-400"
          >
            Salvar
          </button>
          {salvo && <span className="text-xs text-emerald-400">Configuração salva.</span>}
          <BotaoTestarConexao supabaseUrl={config.supabaseUrl} supabaseKey={config.supabaseKey} />
        </div>
      </div>
    </main>
  );
}