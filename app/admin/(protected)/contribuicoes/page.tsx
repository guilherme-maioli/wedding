import { cookies } from "next/headers";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { formatCurrency } from "@/lib/utils";
import ExportCSVButton from "@/components/admin/ExportCSVButton";

export const revalidate = 0;

export default async function ContribuicoesPage() {
  const supabase = createServerComponentClient({ cookies });
  const { data: contributions } = await supabase
    .from("contributions")
    .select("*, gift:gifts(name)")
    .order("created_at", { ascending: false });

  const all = contributions ?? [];
  const totalCompleted = all
    .filter((c) => c.status === "completed")
    .reduce((sum, c) => sum + Number(c.amount), 0);

  const statusLabel: Record<string, string> = {
    completed: "Pago",
    pending: "Pendente",
    failed: "Falhou",
  };

  const statusColor: Record<string, string> = {
    completed: "text-green-600",
    pending: "text-yellow-600",
    failed: "text-red-500",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-stone-700">Contribuições</h1>
        <ExportCSVButton contributions={all} />
      </div>

      <div className="bg-white border border-stone-100 p-4 inline-block">
        <p className="font-sans text-xs tracking-widest uppercase text-stone-400">Total confirmado</p>
        <p className="font-serif text-2xl text-brand">{formatCurrency(totalCompleted)}</p>
      </div>

      <div className="bg-white border border-stone-100 overflow-x-auto">
        <table className="w-full font-sans text-sm min-w-[600px]">
          <thead>
            <tr className="text-left text-xs tracking-widest uppercase text-stone-400 border-b border-stone-100">
              <th className="px-4 py-3">Nome</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Presente</th>
              <th className="px-4 py-3 text-right">Valor</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Mensagem</th>
            </tr>
          </thead>
          <tbody>
            {all.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-stone-400 text-xs">
                  Nenhuma contribuição ainda.
                </td>
              </tr>
            ) : (
              all.map((c) => (
                <tr key={c.id} className="border-b border-stone-50 last:border-0">
                  <td className="px-4 py-3 text-stone-700">{c.contributor_name}</td>
                  <td className="px-4 py-3 text-stone-400 text-xs">{c.contributor_email}</td>
                  <td className="px-4 py-3 text-stone-400 text-xs">{(c.gift as any)?.name ?? "—"}</td>
                  <td className="px-4 py-3 text-right font-medium">{formatCurrency(Number(c.amount))}</td>
                  <td className={`px-4 py-3 text-xs font-medium ${statusColor[c.status]}`}>
                    {statusLabel[c.status]}
                  </td>
                  <td className="px-4 py-3 text-stone-400 text-xs max-w-[150px] truncate">
                    {c.message ?? "—"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
