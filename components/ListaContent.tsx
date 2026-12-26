"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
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
  const [category, setCategory] = useState<string | null>(null);
  // A category name from the other language no longer matches: show everything.
  const active = category && categories.includes(category) ? category : null;
  const shown = active ? localized.filter((g) => g.category === active) : localized;

  return (
    <>
      <PageHeader title={t("gifts.title")}>{t("gifts.description")}</PageHeader>

      {localized.length === 0 ? (
        <p className="py-16 text-center font-sans text-xl font-light text-ink-soft">{t("gifts.empty")}</p>
      ) : (
        <>
          {categories.length > 1 && (
            <div className="mb-10 flex flex-wrap justify-center gap-2">
              {[null, ...categories].map((cat) => (
                <button
                  key={cat ?? "all"}
                  type="button"
                  aria-pressed={active === cat}
                  onClick={() => setCategory(cat ?? null)}
                  className="border border-line px-4 py-2 text-base text-ink-soft transition-colors hover:border-brick aria-pressed:border-brick aria-pressed:bg-brick aria-pressed:text-ivory"
                >
                  {cat ?? t("gifts.all")}
                </button>
              ))}
            </div>
          )}
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-8">
            {shown.map((gift) => (
              <GiftCard key={gift.id} gift={gift} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
