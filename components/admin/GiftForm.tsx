"use client";

import { useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";
import type { Gift } from "@/lib/types";

interface Props {
  mode: "create" | "edit";
  gift?: Gift;
}

const emptyForm = {
  name: "",
  description: "",
  target_amount: "",
  category: "",
  image_url: "",
  name_es: "",
  description_es: "",
  category_es: "",
};

export default function GiftForm({ mode, gift }: Props) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(
    mode === "edit" && gift
      ? {
          name: gift.name,
          description: gift.description ?? "",
          target_amount: String(gift.target_amount),
          category: gift.category ?? "",
          image_url: gift.image_url ?? "",
          name_es: gift.name_es ?? "",
          description_es: gift.description_es ?? "",
          category_es: gift.category_es ?? "",
        }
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
      name: form.name,
      description: form.description || null,
      target_amount: parseFloat(form.target_amount),
      category: form.category || null,
      image_url: form.image_url || null,
      name_es: form.name_es || null,
      description_es: form.description_es || null,
      category_es: form.category_es || null,
    };

    let dbError;
    if (mode === "create") {
      ({ error: dbError } = await supabase.from("gifts").insert(payload));
    } else {
      ({ error: dbError } = await supabase.from("gifts").update(payload).eq("id", gift!.id));
    }

    if (dbError) {
      setError("Erro ao salvar presente.");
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
        className={mode === "create" ? "btn-brand text-xs" : "text-xs text-stone-400 hover:text-brand underline"}
      >
        {mode === "create" ? "Adicionar Presente" : "Editar"}
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-md p-6 space-y-4 my-8">
            <div className="flex justify-between items-center">
              <h2 className="font-serif text-xl text-stone-700">
                {mode === "create" ? "Novo Presente" : "Editar Presente"}
              </h2>
              <button onClick={() => setOpen(false)} className="text-stone-400 hover:text-stone-700">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Portuguese fields */}
              <p className="font-sans text-[10px] tracking-widest uppercase text-stone-400 pt-1">
                Português
              </p>
              {[
                { key: "name", label: "Nome *", type: "text", required: true },
                { key: "target_amount", label: "Valor (R$) *", type: "number", required: true },
                { key: "category", label: "Categoria", type: "text", required: false },
                { key: "image_url", label: "URL da Imagem", type: "url", required: false },
              ].map(({ key, label, type, required }) => (
                <div key={key}>
                  <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
                    {label}
                  </label>
                  <input
                    type={type}
                    required={required}
                    value={(form as any)[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full border border-stone-200 px-3 py-2 font-sans text-sm focus:outline-none focus:border-brand"
                    min={type === "number" ? "1" : undefined}
                    step={type === "number" ? "0.01" : undefined}
                  />
                </div>
              ))}
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
                  Descrição
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full border border-stone-200 px-3 py-2 font-sans text-sm focus:outline-none focus:border-brand resize-none"
                  rows={2}
                />
              </div>

              {/* Spanish fields */}
              <p className="font-sans text-[10px] tracking-widest uppercase text-stone-400 border-t border-stone-100 pt-3 mt-3">
                Español (opcional)
              </p>
              {[
                { key: "name_es", label: "Nombre", type: "text" },
                { key: "category_es", label: "Categoría", type: "text" },
              ].map(({ key, label, type }) => (
                <div key={key}>
                  <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
                    {label}
                  </label>
                  <input
                    type={type}
                    value={(form as any)[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full border border-stone-200 px-3 py-2 font-sans text-sm focus:outline-none focus:border-brand"
                  />
                </div>
              ))}
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
                  Descripción
                </label>
                <textarea
                  value={form.description_es}
                  onChange={(e) => setForm({ ...form, description_es: e.target.value })}
                  className="w-full border border-stone-200 px-3 py-2 font-sans text-sm focus:outline-none focus:border-brand resize-none"
                  rows={2}
                />
              </div>

              {error && <p className="text-red-500 font-sans text-xs">{error}</p>}

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={loading} className="btn-brand flex-1">
                  {loading ? "Salvando..." : "Salvar"}
                </button>
                <button type="button" onClick={() => setOpen(false)} className="btn-outline flex-1">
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
