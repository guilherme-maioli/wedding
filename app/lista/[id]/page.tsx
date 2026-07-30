import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import GiftDetailContent from "@/components/GiftDetailContent";
import { getSupabase } from "@/lib/supabase";
import type { GiftWithProgress } from "@/lib/types";

export const dynamic = "force-dynamic";

async function getGift(id: string): Promise<GiftWithProgress | null> {
  const supabase = getSupabase();
  const { data: gift, error } = await supabase
    .from("gifts")
    .select(`*, contributions(amount, status)`)
    .eq("id", id)
    .single();

  if (error || !gift) return null;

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
}

export default async function GiftPage({ params }: { params: { id: string } }) {
  const gift = await getGift(params.id);
  if (!gift) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 px-6 min-h-screen bg-stone-50">
        <GiftDetailContent gift={gift} />
      </main>
      <footer className="py-10 text-center font-sans text-xs tracking-widest uppercase text-stone-300 border-t border-stone-100">
        Jessica & Guilherme · 02.10.2027
      </footer>
    </>
  );
}
