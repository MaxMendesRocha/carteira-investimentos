import type { ConfigApp } from "@/lib/types/config";

const CHAVE_STORAGE = "carteira:config";

const configPadrao: ConfigApp = {
  brapiToken: "",
  supabaseUrl: "",
  supabaseKey: "",
};

// Guardado no navegador só para conveniência de teste local.
// Na Etapa C, o brapiToken deixa de precisar ficar aqui — passa a viver
// só no .env do servidor, usado por uma função serverless.
export function carregarConfig(): ConfigApp {
  if (typeof window === "undefined") return configPadrao;
  const bruto = window.localStorage.getItem(CHAVE_STORAGE);
  if (!bruto) return configPadrao;
  try {
    return { ...configPadrao, ...JSON.parse(bruto) };
  } catch {
    return configPadrao;
  }
}

export function salvarConfig(config: ConfigApp): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CHAVE_STORAGE, JSON.stringify(config));
}