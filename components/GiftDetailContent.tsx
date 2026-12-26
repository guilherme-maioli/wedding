"use client";

import Image from "next/image";
import Link from "next/link";
import Callas from "@/components/Callas";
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
    <div className="max-w-5xl mx-auto">
      <Link
        href="/lista"
        className="link mb-6 inline-block py-2"
      >
        {t("giftDetail.back")}
      </Link>

      <div className="mt-2">
        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-12">
          <div className="md:sticky md:top-24">
          <div className="relative aspect-square bg-limestone">
            {g.image_url ? (
              <Image src={g.image_url} alt={g.name} fill priority sizes="(max-width: 768px) 100vw, 500px" className="object-cover" />
            ) : (
              <Callas paper="#f1e8de" className="absolute inset-0 m-auto w-1/2 text-brand-dark" />
            )}
          </div>
          </div>

          <div className="flex flex-col">
            {g.category && (
              <p className="mb-2 text-sm text-ink-soft">
                {g.category}
              </p>
            )}
            <h1 className="mb-3 text-4xl leading-tight text-ink">{g.name}</h1>
            {g.description && (
              <p className="mb-6 text-base leading-relaxed text-ink-soft">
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
