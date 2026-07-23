import ListaAlertas from "@/components/radar/ListaAlertas";

export default function RadarPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 p-6 space-y-6">
      <h1 className="text-2xl font-bold">Radar</h1>
      <ListaAlertas />
    </main>
  );
}