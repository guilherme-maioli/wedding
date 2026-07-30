"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageModal() {
  const { showModal, setLocale, t } = useLanguage();
  if (!showModal) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center px-6">
      <div className="bg-white p-10 max-w-sm w-full text-center">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-2">
          Idioma / Language
        </p>
        <h2 className="font-serif text-3xl text-stone-700 mb-1">{t("modal.title")}</h2>
        <p className="font-serif text-xl text-stone-400 mb-8">{t("modal.subtitle")}</p>
        <div className="flex flex-col gap-4">
          <button
            onClick={() => setLocale("pt-BR")}
            className="btn-brand flex items-center justify-center gap-3 py-3"
          >
            <span className="text-2xl" aria-hidden="true">🇧🇷</span>
            {t("modal.ptLabel")}
          </button>
          <button
            onClick={() => setLocale("es")}
            className="btn-outline flex items-center justify-center gap-3 py-3"
          >
            <span className="text-2xl" aria-hidden="true">🇪🇸</span>
            {t("modal.esLabel")}
          </button>
        </div>
      </div>
    </div>
  );
}
