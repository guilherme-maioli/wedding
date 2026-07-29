"use client";

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteGiftButton({ giftId }: { giftId: string }) {
  const supabase = createClientComponentClient();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm("Tem certeza que deseja excluir este presente?")) return;
    setLoading(true);
    await supabase.from("gifts").delete().eq("id", giftId);
    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="text-xs text-red-400 hover:text-red-600 underline disabled:opacity-50"
    >
      {loading ? "..." : "Excluir"}
    </button>
  );
}
