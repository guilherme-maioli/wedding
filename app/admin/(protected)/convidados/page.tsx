import { cookies } from "next/headers";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import GuestForm from "@/components/admin/GuestForm";
import DeleteGuestButton from "@/components/admin/DeleteGuestButton";
import GuestDetail from "@/components/admin/GuestDetail";
import type { GuestWithConfirmation } from "@/lib/types";

export const revalidate = 0;

export default async function ConvidadosPage() {
  const supabase = createServerComponentClient({ cookies });
  const { data: raw } = await supabase
    .from("guests")
    .select("*, rsvp_confirmations(*)")
    .order("name", { ascending: true });

  const guests: GuestWithConfirmation[] = (raw ?? []).map((g: any) => ({
    id: g.id,
    name: g.name,
    companions_count: g.companions_count,
    created_at: g.created_at,
    confirmation: (g.rsvp_confirmations as any[])[0] ?? null,
  }));

  const totalVagas = guests.reduce((s, g) => s + g.companions_count, 0);
  const totalConfirmados = guests
    .filter((g) => g.confirmation)
    .reduce((s, g) => s + (g.confirmation?.confirmed_count ?? 0), 0);
  const totalPendentes = totalVagas - totalConfirmados;

  return (
    <div className="space-y-8">
      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total de vagas", value: totalVagas },
          { label: "Confirmados", value: totalConfirmados },
          { label: "Pendentes", value: totalPendentes },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white border border-stone-100 p-4 text-center">
            <p className="font-serif text-3xl text-stone-700">{value}</p>
            <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mt-1">
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-stone-700">Convidados</h1>
        <GuestForm mode="create" />
      </div>

      <div className="bg-white border border-stone-100">
        {guests.length === 0 ? (
          <div className="p-10 text-center font-sans text-xs text-stone-400">
            Nenhum convidado cadastrado ainda.
          </div>
        ) : (
          <table className="w-full font-sans text-sm">
            <thead>
              <tr className="text-left text-xs tracking-widest uppercase text-stone-400 border-b border-stone-100">
                <th className="px-4 py-3">Nome</th>
                <th className="px-4 py-3 text-center">Vagas</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Confirmados</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {guests.map((guest) => (
                <tr key={guest.id} className="border-b border-stone-50 last:border-0">
                  <td className="px-4 py-3 text-stone-700">{guest.name}</td>
                  <td className="px-4 py-3 text-center text-stone-400">
                    {guest.companions_count}
                  </td>
                  <td className="px-4 py-3">
                    {guest.confirmation ? (
                      <span className="text-brand font-medium text-xs">Confirmado ✓</span>
                    ) : (
                      <span className="text-stone-300 text-xs">Pendente</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center text-stone-400">
                    {guest.confirmation
                      ? `${guest.confirmation.confirmed_count}/${guest.companions_count}`
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3 justify-end items-center">
                      {guest.confirmation && (
                        <GuestDetail confirmation={guest.confirmation} />
                      )}
                      <GuestForm mode="edit" guest={guest} />
                      <DeleteGuestButton guestId={guest.id} />
                    </div>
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
