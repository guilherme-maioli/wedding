"use client";

import { formatCurrency } from "@/lib/utils";

interface Contribution {
  contributor_name: string;
  contributor_email: string;
  amount: number;
  message: string | null;
  status: string;
  created_at: string;
  gift?: { name: string } | null;
}

export default function ExportCSVButton({ contributions }: { contributions: Contribution[] }) {
  function downloadCSV() {
    const header = ["Nome", "Email", "Presente", "Valor", "Status", "Mensagem", "Data"];
    const rows = contributions.map((c) => [
      c.contributor_name,
      c.contributor_email,
      (c.gift as any)?.name ?? "",
      formatCurrency(Number(c.amount)),
      c.status,
      c.message ?? "",
      new Date(c.created_at).toLocaleString("pt-BR"),
    ]);

    const csv = [header, ...rows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "contribuicoes.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button onClick={downloadCSV} className="btn-outline text-xs">
      Exportar CSV
    </button>
  );
}
