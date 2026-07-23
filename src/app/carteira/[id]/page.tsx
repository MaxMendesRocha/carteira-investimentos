import SeletorCarteira from "@/components/carteira/SeletorCarteira";
import ListaAtivos from "@/components/carteira/ListaAtivos";

interface CarteiraPageProps {
  params: Promise<{ id: string }>;
}

export default async function CarteiraPage({ params }: CarteiraPageProps) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 p-6 space-y-6">
      <h1 className="text-2xl font-bold">Carteiras</h1>
      <SeletorCarteira carteiraAtivaId={id} />
      <ListaAtivos carteiraId={id} />
    </main>
  );
}