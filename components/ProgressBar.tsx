import { formatCurrency } from "@/lib/utils";

interface Props {
  contributed: number;
  target: number;
}

export default function ProgressBar({ contributed, target }: Props) {
  const pct = Math.min((contributed / target) * 100, 100);
  const remaining = Math.max(target - contributed, 0);

  return (
    <div className="w-full">
      <div className="flex justify-between font-sans text-sm text-stone-500 mb-2">
        <span>
          <strong className="text-brand font-semibold">{formatCurrency(contributed)}</strong>
          {" "}arrecadados
        </span>
        <span>Meta: {formatCurrency(target)}</span>
      </div>
      <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-brand rounded-full transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
      {remaining > 0 && (
        <p className="font-sans text-xs text-stone-400 mt-1 text-right">
          Faltam {formatCurrency(remaining)}
        </p>
      )}
    </div>
  );
}
