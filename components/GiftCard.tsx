"use client";

import Image from "next/image";
import Link from "next/link";
import Callas from "./Callas";
import ProgressBar from "./ProgressBar";
import type { GiftWithProgress } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";

interface Props {
  gift: GiftWithProgress;
}

export default function GiftCard({ gift }: Props) {
  const { t } = useLanguage();

  return (
    <Link href={`/lista/${gift.id}`} className="group flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-limestone">
        {gift.image_url ? (
          <Image
            src={gift.image_url}
            alt=""
            fill
            sizes="(max-width: 768px) 50vw, 320px"
            className="object-cover"
          />
        ) : (
          <Callas paper="#f1e8de" className="absolute inset-0 m-auto w-1/2 text-brand-dark" />
        )}
        {gift.is_complete && (
          <span className="absolute inset-x-0 bottom-0 bg-ivory/95 py-2 text-center text-sm text-brick">
            {t("gifts.goalReached")}
          </span>
        )}
      </div>

      <h2 className="mt-4 text-2xl font-medium leading-tight text-ink group-hover:text-brick">{gift.name}</h2>
      {gift.description && (
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink-soft">{gift.description}</p>
      )}
      <div className="mt-auto pt-4">
        <ProgressBar contributed={gift.contributed_amount} target={gift.target_amount} />
        <span className="btn-outline mt-4 w-full group-hover:bg-brick group-hover:text-ivory">
          {t("gifts.contribute")}
        </span>
      </div>
    </Link>
  );
}
