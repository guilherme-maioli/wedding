import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProgressBar from "@/components/ProgressBar";
import ContributionForm from "@/components/ContributionForm";
import { getSupabase } from "@/lib/supabase";
import type { GiftWithProgress } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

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
        <div className="max-w-3xl mx-auto">
          <Link
            href="/lista"
            className="font-sans text-xs tracking-widest uppercase text-stone-400 hover:text-brand transition-colors mb-8 inline-flex items-center gap-2"
          >
            ← Voltar à lista
          </Link>

          <div className="bg-white border border-stone-100 mt-4">
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-square bg-stone-50">
                {gift.image_url ? (
                  <Image src={gift.image_url} alt={gift.name} fill className="object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-200 font-serif text-6xl">
                    ♡
                  </div>
                )}
              </div>

              <div className="p-8 flex flex-col">
                {gift.category && (
                  <p className="font-sans text-[10px] tracking-widest uppercase text-brand mb-2">
                    {gift.category}
                  </p>
                )}
                <h1 className="font-serif text-3xl text-stone-700 mb-3">{gift.name}</h1>
                {gift.description && (
                  <p className="font-sans text-sm text-stone-400 leading-relaxed mb-6">
                    {gift.description}
                  </p>
                )}

                <ProgressBar contributed={gift.contributed_amount} target={gift.target_amount} />

                <div className="mt-8">
                  <ContributionForm gift={gift} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-10 text-center font-sans text-xs tracking-widest uppercase text-stone-300 border-t border-stone-100">
        Jessica & Guilherme · 02.10.2027
      </footer>
    </>
  );
}
