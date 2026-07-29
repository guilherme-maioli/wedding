import { cookies } from "next/headers";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

export const revalidate = 0;

export default async function AdminDashboard() {
  const supabase = createServerComponentClient({ cookies });

  const [{ data: gifts }, { data: contributions }] = await Promise.all([
    supabase.from("gifts").select("id, name, target_amount"),
    supabase.from("contributions").select("amount, status, contributor_name, gift_id, created_at").order("created_at", { ascending: false }),
  ]);

  const completed = (contributions ?? []).filter((c) => c.status === "completed");
  const totalRaised = completed.reduce((sum, c) => sum + Number(c.amount), 0);
  const totalTarget = (gifts ?? []).reduce((sum, g) => sum + Number(g.target_amount), 0);
  const recentContributions = completed.slice(0, 10);

  const giftMap = Object.fromEntries((gifts ?? []).map((g) => [g.id, g.name]));

  return (
    <div className="space-y-8">
      <h1 className="font-serif text-2xl text-stone-700">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-stone-100 p-6">
          <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-1">Total Arrecadado</p>
          <p className="font-serif text-3xl text-brand">{formatCurrency(totalRaised)}</p>
          <p className="font-sans text-xs text-stone-400 mt-1">de {formatCurrency(totalTarget)} na meta</p>
        </div>
        <div className="bg-white border border-stone-100 p-6">
          <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-1">Contribuições</p>
          <p className="font-serif text-3xl text-stone-700">{completed.length}</p>
          <p className="font-sans text-xs text-stone-400 mt-1">pagamentos confirmados</p>
        </div>
        <div className="bg-white border border-stone-100 p-6">
          <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-1">Presentes</p>
          <p className="font-serif text-3xl text-stone-700">{(gifts ?? []).length}</p>
          <p className="font-sans text-xs text-stone-400 mt-1">itens na lista</p>
        </div>
      </div>

      {/* Quick links */}
      <div className="flex gap-4">
        <Link href="/admin/presentes" className="btn-brand text-xs">Gerenciar Presentes</Link>
        <Link href="/admin/contribuicoes" className="btn-outline text-xs">Ver Contribuições</Link>
      </div>

      {/* Recent contributions */}
      <div className="bg-white border border-stone-100 p-6">
        <h2 className="font-serif text-lg text-stone-700 mb-4">Contribuições Recentes</h2>
        {recentContributions.length === 0 ? (
          <p className="font-sans text-xs text-stone-400">Nenhuma contribuição ainda.</p>
        ) : (
          <table className="w-full text-sm font-sans">
            <thead>
              <tr className="text-left text-xs tracking-widest uppercase text-stone-400 border-b border-stone-100">
                <th className="pb-2">Nome</th>
                <th className="pb-2">Presente</th>
                <th className="pb-2 text-right">Valor</th>
              </tr>
            </thead>
            <tbody>
              {recentContributions.map((c, i) => (
                <tr key={i} className="border-b border-stone-50 last:border-0">
                  <td className="py-2 text-stone-700">{c.contributor_name}</td>
                  <td className="py-2 text-stone-400 text-xs">{giftMap[c.gift_id] ?? "—"}</td>
                  <td className="py-2 text-right text-brand font-medium">{formatCurrency(Number(c.amount))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
