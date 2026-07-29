import { cookies } from "next/headers";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { formatCurrency } from "@/lib/utils";
import GiftForm from "@/components/admin/GiftForm";
import DeleteGiftButton from "@/components/admin/DeleteGiftButton";

export const revalidate = 0;

export default async function PresentesPage() {
  const supabase = createServerComponentClient({ cookies });
  const { data: gifts } = await supabase
    .from("gifts")
    .select("*, contributions(amount, status)")
    .order("created_at", { ascending: true });

  const giftsWithProgress = (gifts ?? []).map((gift: any) => {
    const contributed = (gift.contributions as any[])
      .filter((c: any) => c.status === "completed")
      .reduce((sum: number, c: any) => sum + Number(c.amount), 0);
    return { ...gift, contributed_amount: contributed };
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-stone-700">Presentes</h1>
        <GiftForm mode="create" />
      </div>

      <div className="bg-white border border-stone-100">
        {giftsWithProgress.length === 0 ? (
          <div className="p-10 text-center font-sans text-xs text-stone-400">
            Nenhum presente cadastrado ainda.
          </div>
        ) : (
          <table className="w-full font-sans text-sm">
            <thead>
              <tr className="text-left text-xs tracking-widest uppercase text-stone-400 border-b border-stone-100">
                <th className="px-4 py-3">Nome</th>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3 text-right">Meta</th>
                <th className="px-4 py-3 text-right">Arrecadado</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {giftsWithProgress.map((gift: any) => (
                <tr key={gift.id} className="border-b border-stone-50 last:border-0">
                  <td className="px-4 py-3 text-stone-700">{gift.name}</td>
                  <td className="px-4 py-3 text-stone-400 text-xs">{gift.category ?? "—"}</td>
                  <td className="px-4 py-3 text-right">{formatCurrency(gift.target_amount)}</td>
                  <td className="px-4 py-3 text-right text-brand font-medium">
                    {formatCurrency(gift.contributed_amount)}
                  </td>
                  <td className="px-4 py-3 flex gap-2 justify-end">
                    <GiftForm mode="edit" gift={gift} />
                    <DeleteGiftButton giftId={gift.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
