"use client";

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
    <div className="text-center max-w-md">
      <div className="w-16 h-16 rounded-full border border-brand flex items-center justify-center mx-auto mb-6 font-serif text-3xl text-brand">
        ♡
      </div>

      <h1 className="font-serif text-4xl text-stone-700 mb-4">{t("thanks.title")}</h1>

      <p className="font-sans text-stone-500 text-sm leading-relaxed mb-8">{message}</p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/lista" className="btn-outline">
          {t("thanks.backToList")}
        </Link>
        <Link href="/" className="btn-brand">
          {t("thanks.backToHome")}
        </Link>
      </div>
    </div>
  );
}
