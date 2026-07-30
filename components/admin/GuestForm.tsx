"use client";

import { useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";
import type { Guest } from "@/lib/types";

interface Props {
  mode: "create" | "edit";
  guest?: Guest;
}

const emptyForm = { name: "", companions_count: "1" };

export default function GuestForm({ mode, guest }: Props) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(
    mode === "edit" && guest
      ? { name: guest.name, companions_count: String(guest.companions_count) }
      : emptyForm
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClientComponentClient();
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      name: form.name.trim(),
      companions_count: Math.max(1, parseInt(form.companions_count, 10)),
    };

    let dbError;
    if (mode === "create") {
      ({ error: dbError } = await supabase.from("guests").insert(payload));
    } else {
      ({ error: dbError } = await supabase.from("guests").update(payload).eq("id", guest!.id));
    }

    if (dbError) {
      setError("Erro ao salvar convidado.");
      setLoading(false);
      return;
    }

    setOpen(false);
    setForm(emptyForm);
    router.refresh();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={
          mode === "create"
            ? "btn-brand text-xs"
            : "text-xs text-stone-400 hover:text-brand underline"
        }
      >
        {mode === "create" ? "Adicionar Convidado" : "Editar"}
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-sm p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-serif text-xl text-stone-700">
                {mode === "create" ? "Novo Convidado" : "Editar Convidado"}
              </h2>
              <button onClick={() => setOpen(false)} className="text-stone-400 hover:text-stone-700">
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
                  Nome *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-stone-200 px-3 py-2 font-sans text-sm focus:outline-none focus:border-brand"
                  placeholder="Ex: Carlos Roberto Maioli"
                />
              </div>

              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
                  Número de vagas *
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  max={20}
                  value={form.companions_count}
                  onChange={(e) => setForm({ ...form, companions_count: e.target.value })}
                  className="w-full border border-stone-200 px-3 py-2 font-sans text-sm focus:outline-none focus:border-brand"
                />
                <p className="font-sans text-[10px] text-stone-400 mt-1">
                  Incluindo o próprio convidado
                </p>
              </div>

              {error && <p className="text-red-500 font-sans text-xs">{error}</p>}

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={loading} className="btn-brand flex-1">
                  {loading ? "Salvando..." : "Salvar"}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn-outline flex-1"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
