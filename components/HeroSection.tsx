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
          href="https://www.google.com/maps/place/Espa%C3%A7o+Seringueira/@-22.7939981,-47.6470158,17z/data=!3m1!4b1!4m6!3m5!1s0x94c63a619a9c3ae9:0x5fdf76798d7e7be8!8m2!3d-22.7939981!4d-47.6470158!16s%2Fg%2F11btwvs_v0"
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
