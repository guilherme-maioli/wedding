"use client";

import { formatCurrency } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

interface Props {
  contributed: number;
  target: number;
}

export default function ProgressBar({ contributed, target }: Props) {
  const { t } = useLanguage();
  const pct = target > 0 ? Math.min((contributed / target) * 100, 100) : 0;
  const remaining = Math.max(target - contributed, 0);

  return (
    <div className="w-full text-sm text-ink-soft">
      <div className="mb-2 h-2 w-full bg-limestone">
        <div className="h-full bg-brand" style={{ width: `${pct}%` }} />
      </div>
      <div className="flex flex-wrap justify-between gap-x-4">
        <span>
          <strong className="text-ink">{formatCurrency(contributed)}</strong> {t("gifts.contributed")}
        </span>
        <span>
          {t("gifts.goal")}: {formatCurrency(target)}
        </span>
      </div>
      {remaining > 0 && (
        <p className="mt-1">
          {t("gifts.remaining")} {formatCurrency(remaining)}
        </p>
      )}
    </div>
  );
}
