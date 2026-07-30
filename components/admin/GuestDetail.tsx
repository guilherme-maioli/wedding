"use client";

import { useState } from "react";
import type { RsvpConfirmation } from "@/lib/types";

export default function GuestDetail({ confirmation }: { confirmation: RsvpConfirmation }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="text-xs text-brand hover:underline"
      >
        {open ? "fechar" : "ver"}
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-sm p-6 space-y-3">
            <div className="flex justify-between items-center">
              <h2 className="font-serif text-xl text-stone-700">Confirmação</h2>
              <button onClick={() => setOpen(false)} className="text-stone-400 hover:text-stone-700">
                ✕
              </button>
            </div>

            <div className="font-sans text-sm space-y-2">
              <p>
                <span className="text-xs tracking-widest uppercase text-stone-400">Telefone</span>
                <br />
                <span className="text-stone-700">{confirmation.phone}</span>
              </p>
              <p>
                <span className="text-xs tracking-widest uppercase text-stone-400">
                  Confirmados ({confirmation.confirmed_count})
                </span>
              </p>
              <ul className="space-y-1">
                {confirmation.confirmed_names.map((name, i) => (
                  <li key={i} className="text-stone-700 pl-2 border-l-2 border-brand">
                    {name}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-stone-300 pt-2">
                {new Date(confirmation.created_at).toLocaleString("pt-BR")}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
