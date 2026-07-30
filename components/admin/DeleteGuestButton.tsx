"use client";

import { useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";

export default function DeleteGuestButton({ guestId }: { guestId: string }) {
  const [loading, setLoading] = useState(false);
  const supabase = createClientComponentClient();
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Excluir este convidado? A confirmação de presença também será excluída.")) return;
    setLoading(true);
    await supabase.from("guests").delete().eq("id", guestId);
    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="text-xs text-stone-400 hover:text-red-400 underline"
    >
      {loading ? "..." : "Excluir"}
    </button>
  );
}
