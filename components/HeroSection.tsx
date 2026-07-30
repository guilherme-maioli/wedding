"use client";

import Link from "next/link";
import Countdown from "./Countdown";
import { useLanguage } from "@/context/LanguageContext";

const WEDDING_DATE = new Date("2027-10-02T17:00:00-03:00");

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 bg-stone-50">
      <div className="w-px h-16 bg-brand-light mb-8" />

      <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-6">
        {t("hero.tagline")}
      </p>

      <h1 className="font-serif font-light text-5xl md:text-7xl text-stone-700 leading-tight mb-4">
        Jessica
        <span className="block text-brand text-4xl md:text-5xl my-2">&</span>
        Guilherme
      </h1>

      <div className="section-divider w-32 my-6" />

      <div className="font-sans text-sm tracking-widest uppercase text-stone-500 space-y-1 mb-10">
        <p>{t("hero.date")}</p>
        <a
          href="https://share.google/1gm39QeOTXzg8XXyO"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-brand transition-colors block"
        >
          {t("hero.venue")}
        </a>
      </div>

      <Countdown
        targetDate={WEDDING_DATE}
        labels={{
          days: t("hero.countdown.days"),
          hours: t("hero.countdown.hours"),
          min: t("hero.countdown.min"),
          sec: t("hero.countdown.sec"),
        }}
      />

      <div className="flex flex-col sm:flex-row gap-4 mt-10">
        <Link href="/lista" className="btn-brand">
          {t("hero.ctaGifts")}
        </Link>
        <Link href="/fotos" className="btn-outline">
          {t("hero.ctaPhotos")}
        </Link>
      </div>

      <div className="w-px h-16 bg-brand-light mt-12" />
    </section>
  );
}
