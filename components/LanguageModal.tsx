"use client";

import { usePathname } from "next/navigation";
import Monogram from "./Monogram";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageModal() {
  const { showModal, setLocale, t } = useLanguage();
  const pathname = usePathname();

  // On the home page the envelope asks for the language.
  if (!showModal || pathname === "/") return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 px-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="language-title"
        className="w-full max-w-sm bg-ivory p-10 text-center"
      >
        <Monogram className="text-4xl text-brick" />
        <h2 id="language-title" className="mt-6 text-3xl text-ink">
          {t("modal.title")}
        </h2>
        <p className="mb-8 mt-1 font-sans text-lg font-light italic text-ink-soft">{t("modal.subtitle")}</p>
        <div className="flex flex-col gap-3">
          <button onClick={() => setLocale("pt-BR")} className="btn-brand">
            {t("modal.ptLabel")}
          </button>
          <button onClick={() => setLocale("es")} className="btn-brand">
            {t("modal.esLabel")}
          </button>
        </div>
      </div>
    </div>
  );
}
