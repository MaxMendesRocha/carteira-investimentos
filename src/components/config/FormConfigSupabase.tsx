interface FormConfigSupabaseProps {
  url: string;
  chave: string;
  onChangeUrl: (valor: string) => void;
  onChangeChave: (valor: string) => void;
}

export default function FormConfigSupabase({
  url,
  chave,
  onChangeUrl,
  onChangeChave,
}: FormConfigSupabaseProps) {
  return (
    <div className="grid md:grid-cols-2 gap-3">
      <div>
        <label className="text-xs mono text-zinc-500">SUPABASE URL</label>
        <input
          value={url}
          onChange={(e) => onChangeUrl(e.target.value)}
          placeholder="https://xxx.supabase.co"
          className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2.5 text-sm mono"
        />
      </div>
      <div>
        <label className="text-xs mono text-zinc-500">SUPABASE ANON KEY</label>
        <input
          value={chave}
          onChange={(e) => onChangeChave(e.target.value)}
          placeholder="eyJ..."
          className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2.5 text-sm mono"
        />
      </div>
    </div>
  );
}