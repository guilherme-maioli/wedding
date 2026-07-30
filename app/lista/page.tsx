import Navbar from "@/components/Navbar";
import ListaContent from "@/components/ListaContent";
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

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 px-6 min-h-screen">
        <div className="max-w-5xl mx-auto">
          <ListaContent gifts={gifts} />
        </div>
      </main>
      <footer className="py-10 text-center font-sans text-xs tracking-widest uppercase text-stone-300 border-t border-stone-100">
        Jessica & Guilherme · 02.10.2027
      </footer>
    </>
  );
}
