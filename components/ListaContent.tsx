"use client";

import GiftCard from "@/components/GiftCard";
import { useLanguage } from "@/context/LanguageContext";
import { localizedGift } from "@/lib/i18n";
import type { GiftWithProgress } from "@/lib/types";

interface Props {
  gifts: GiftWithProgress[];
}

export default function ListaContent({ gifts }: Props) {
  const { t, locale } = useLanguage();
  const localized = gifts.map((g) => localizedGift(g, locale));
  const categories = [...new Set(localized.map((g) => g.category).filter(Boolean))];

  return (
    <>
      <div className="text-center mb-12">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-4">
          {t("gifts.label")}
        </p>
        <h1 className="section-title mb-4">{t("gifts.title")}</h1>
        <div className="section-divider" />
        <p className="font-sans text-sm text-stone-400 mt-4 max-w-md mx-auto">
          {t("gifts.description")}
        </p>
      </div>

      {localized.length === 0 ? (
        <p className="text-center font-sans text-stone-400 py-20">{t("gifts.empty")}</p>
      ) : (
        <>
          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2 justify-center mb-10">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className="font-sans text-xs tracking-widest uppercase text-stone-400 border border-stone-200 px-3 py-1"
                >
                  {cat}
                </span>
              ))}
            </div>
          )}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {localized.map((gift) => (
              <GiftCard key={gift.id} gift={gift} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
