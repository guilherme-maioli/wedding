import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
      <main className="px-6 pb-24 pt-32 min-h-svh">
        <GiftDetailContent gift={gift} />
      </main>
      <Footer />
    </>
  );
}
