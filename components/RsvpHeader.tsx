"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function RsvpHeader() {
  const { t } = useLanguage();
  return (
    <div className="text-center mb-12">
      <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-4">
        Jessica & Guilherme
      </p>
      <h1 className="section-title mb-4">{t("rsvp.pageTitle")}</h1>
      <div className="section-divider" />
    </div>
  );
}
