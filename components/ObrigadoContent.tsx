"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

interface Contribution {
  contributor_name: string;
  gift: { name: string } | null;
}

interface Props {
  contribution: Contribution | null;
}

export default function ObrigadoContent({ contribution }: Props) {
  const { t } = useLanguage();

  const message = contribution
    ? t("thanks.messageWithName")
        .replace("{name}", contribution.contributor_name)
        .replace("{gift}", contribution.gift?.name ?? "")
    : t("thanks.message");

  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2 md:gap-16">
      <div className="relative aspect-[4/3] md:aspect-[4/5]">
        <Image
          src="/fotos/web/84.jpg"
          alt={t("photos.alt.84")}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 480px"
          className="object-cover object-[50%_35%]"
        />
        <div className="scallop absolute inset-x-0 -bottom-px rotate-180 text-ivory" />
      </div>
      <div>
        <h1 className="section-title">{t("thanks.title")}</h1>
        <p className="mb-8 mt-4 text-lg leading-relaxed text-ink-soft">{message}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-brand">
            {t("thanks.backToHome")}
          </Link>
          <Link href="/lista" className="btn-outline">
            {t("thanks.backToList")}
          </Link>
        </div>
      </div>
    </div>
  );
}
