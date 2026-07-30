"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function HomeContent() {
  const { t } = useLanguage();

  return (
    <>
      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-4">
            {t("home.event.label")}
          </p>
          <h2 className="section-title mb-4">{t("home.event.title")}</h2>
          <div className="section-divider" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            <div>
              <p className="font-serif text-2xl text-stone-600 mb-1">02.10.2027</p>
              <p className="font-sans text-xs tracking-widest uppercase text-stone-400">
                {t("home.event.dateLabel")}
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl text-stone-600 mb-1">17h00</p>
              <p className="font-sans text-xs tracking-widest uppercase text-stone-400">
                {t("home.event.timeLabel")}
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl text-stone-600 mb-1">Fazenda Seringueira</p>
              <p className="font-sans text-xs tracking-widest uppercase text-stone-400">
                {t("home.event.venueLabel")}
              </p>
              <a
                href="https://share.google/1gm39QeOTXzg8XXyO"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs text-brand hover:underline mt-1 inline-block"
              >
                {t("home.event.viewMap")} →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-stone-50">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-4">
            {t("home.gifts.label")}
          </p>
          <h2 className="section-title mb-4">{t("home.gifts.title")}</h2>
          <div className="section-divider" />
          <p className="font-sans text-stone-500 text-sm leading-relaxed mt-6 mb-8 max-w-md mx-auto">
            {t("home.gifts.description")}
          </p>
          <Link href="/lista" className="btn-brand">
            {t("home.gifts.cta")}
          </Link>
        </div>
      </section>
    </>
  );
}
