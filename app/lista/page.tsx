import Navbar from "@/components/Navbar";
import GiftCard from "@/components/GiftCard";
import { getSupabase } from "@/lib/supabase";
import type { GiftWithProgress } from "@/lib/types";

export const metadata = {
  title: "Lista de Presentes — Jessica & Guilherme",
};

export const dynamic = "force-dynamic";

async function getGifts(): Promise<GiftWithProgress[]> {
  const supabase = getSupabase();
  const { data: gifts, error } = await supabase
    .from("gifts")
    .select(`*, contributions(amount, status)`)
    .order("created_at", { ascending: true });

  if (error || !gifts) return [];

  return gifts.map((gift: any) => {
    const contributed = (gift.contributions as any[])
      .filter((c) => c.status === "completed")
      .reduce((sum: number, c: any) => sum + Number(c.amount), 0);

    return {
      ...gift,
      contributed_amount: contributed,
      percentage: gift.target_amount > 0 ? (contributed / gift.target_amount) * 100 : 0,
      remaining: Math.max(gift.target_amount - contributed, 0),
      is_complete: contributed >= gift.target_amount,
    };
  });
}

export default async function ListaPage() {
  const gifts = await getGifts();
  const categories = [...new Set(gifts.map((g) => g.category).filter(Boolean))];

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 px-6 min-h-screen">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-4">Presentear</p>
            <h1 className="section-title mb-4">Lista de Presentes</h1>
            <div className="section-divider" />
            <p className="font-sans text-sm text-stone-400 mt-4 max-w-md mx-auto">
              Escolha um item e contribua com qualquer valor. Cada contribuição conta!
            </p>
          </div>

          {gifts.length === 0 ? (
            <p className="text-center font-sans text-stone-400 py-20">
              A lista de presentes será divulgada em breve.
            </p>
          ) : (
            <>
              {categories.length > 1 && (
                <div className="flex flex-wrap gap-2 justify-center mb-10">
                  {categories.map((cat) => (
                    <span
                      key={cat}
                      className="font-sans text-xs tracking-widest uppercase text-stone-400 border border-stone-200 px-3 py-1"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {gifts.map((gift) => (
                  <GiftCard key={gift.id} gift={gift} />
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <footer className="py-10 text-center font-sans text-xs tracking-widest uppercase text-stone-300 border-t border-stone-100">
        Jessica & Guilherme · 02.10.2027
      </footer>
    </>
  );
}
