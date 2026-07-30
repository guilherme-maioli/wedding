"use client";

import Image from "next/image";
import Link from "next/link";
import ProgressBar from "@/components/ProgressBar";
import ContributionForm from "@/components/ContributionForm";
import { useLanguage } from "@/context/LanguageContext";
import { localizedGift } from "@/lib/i18n";
import type { GiftWithProgress } from "@/lib/types";

interface Props {
  gift: GiftWithProgress;
}

export default function GiftDetailContent({ gift }: Props) {
  const { t, locale } = useLanguage();
  const g = localizedGift(gift, locale);

  return (
    <div className="max-w-3xl mx-auto">
      <Link
        href="/lista"
        className="font-sans text-xs tracking-widest uppercase text-stone-400 hover:text-brand transition-colors mb-8 inline-flex items-center gap-2"
      >
        {t("giftDetail.back")}
      </Link>

      <div className="bg-white border border-stone-100 mt-4">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square bg-stone-50">
            {g.image_url ? (
              <Image src={g.image_url} alt={g.name} fill className="object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-stone-200 font-serif text-6xl">
                ♡
              </div>
            )}
          </div>

          <div className="p-8 flex flex-col">
            {g.category && (
              <p className="font-sans text-[10px] tracking-widest uppercase text-brand mb-2">
                {g.category}
              </p>
            )}
            <h1 className="font-serif text-3xl text-stone-700 mb-3">{g.name}</h1>
            {g.description && (
              <p className="font-sans text-sm text-stone-400 leading-relaxed mb-6">
                {g.description}
              </p>
            )}

            <ProgressBar contributed={g.contributed_amount} target={g.target_amount} />

            <div className="mt-8">
              <ContributionForm gift={gift} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
