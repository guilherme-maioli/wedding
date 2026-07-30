"use client";

import Image from "next/image";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";
import type { GiftWithProgress } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";

interface Props {
  gift: GiftWithProgress;
}

export default function GiftCard({ gift }: Props) {
  const { t } = useLanguage();

  return (
    <div className="border border-stone-100 bg-white flex flex-col group">
      <div className="relative aspect-square overflow-hidden bg-stone-50">
        {gift.image_url ? (
          <Image
            src={gift.image_url}
            alt={gift.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-stone-300 font-serif text-4xl">
            ♡
          </div>
        )}
        {gift.is_complete && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="font-sans text-xs tracking-widest uppercase text-brand font-semibold">
              {t("gifts.goalReached")}
            </span>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        {gift.category && (
          <p className="font-sans text-[10px] tracking-widest uppercase text-brand mb-1">
            {gift.category}
          </p>
        )}
        <h3 className="font-serif text-lg text-stone-700 mb-1">{gift.name}</h3>
        {gift.description && (
          <p className="font-sans text-xs text-stone-400 mb-3 line-clamp-2 flex-1">
            {gift.description}
          </p>
        )}

        <div className="mt-auto">
          <div className="flex justify-between font-sans text-xs text-stone-400 mb-1">
            <span>{formatCurrency(gift.contributed_amount)} {t("gifts.contributed")}</span>
            <span>{formatCurrency(gift.target_amount)}</span>
          </div>
          <div className="w-full h-1 bg-stone-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand rounded-full transition-all duration-500"
              style={{ width: `${Math.min(gift.percentage, 100)}%` }}
            />
          </div>

          <Link
            href={`/lista/${gift.id}`}
            className="btn-outline w-full text-center mt-4 block text-xs"
          >
            {t("gifts.contribute")}
          </Link>
        </div>
      </div>
    </div>
  );
}
