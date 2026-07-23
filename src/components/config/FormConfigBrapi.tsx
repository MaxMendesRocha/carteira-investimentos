interface FormConfigBrapiProps {
  valor: string;
  onChange: (valor: string) => void;
}

export default function FormConfigBrapi({ valor, onChange }: FormConfigBrapiProps) {
  return (
    <div>
      <label className="text-xs mono text-zinc-500">BRAPI TOKEN (grátis em brapi.dev)</label>
      <input
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ex: a1b2c3... (deixe vazio para usar mock)"
        className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2.5 text-sm mono"
      />
      <div className="text-[11px] text-zinc-500 mt-1">
        Como pegar: acesse brapi.dev → Dashboard → Create Token → copie e cole aqui. Na Etapa C
        esse token passa a ser usado por uma função no servidor, sem ficar exposto no navegador.
      </div>
    </div>
  );
}