import PatrimonioResumo from "@/components/dashboard/PatrimonioResumo";
import GraficoSetor from "@/components/dashboard/GraficoSetor";
import GraficoClasse from "@/components/dashboard/GraficoClasse";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <PatrimonioResumo />
      <div className="grid md:grid-cols-2 gap-6">
        <GraficoSetor />
        <GraficoClasse />
      </div>
    </main>
  );
}