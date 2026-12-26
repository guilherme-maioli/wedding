"use client";

import Image from "next/image";
import Link from "next/link";
import Countdown from "./Countdown";
import { useLanguage } from "@/context/LanguageContext";

const WEDDING_DATE = new Date("2027-10-02T17:00:00-03:00");

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="grid pt-16 lg:min-h-svh lg:grid-cols-[11fr_9fr]">
      <div className="relative h-[42svh] min-h-64 lg:order-2 lg:h-auto">
        <Image
          src="/fotos/web/90.jpg"
          alt={t("photos.alt.90")}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover object-[50%_14%] lg:object-[50%_30%]"
        />
        <div className="scallop absolute inset-x-0 -bottom-px rotate-180 text-ivory lg:hidden" />
        <div className="scallop-y absolute inset-y-0 -left-px hidden text-ivory lg:block" />
      </div>

      <div className="flex flex-col items-center justify-center px-6 pb-16 pt-8 text-center lg:py-16">
        <h1 className="text-[clamp(3.75rem,9vw,8rem)] leading-[0.88] tracking-[-0.02em] text-ink">
          Jessica
          <span className="block text-[0.7em] font-light italic leading-none text-brick">&amp;</span>
          Guilherme
        </h1>

        <p className="mt-8 font-serif text-2xl font-medium leading-snug text-ink">
          {t("invite.date")}
          <span className="block">{t("hero.venue")}</span>
        </p>

        <div className="mt-8 flex w-full max-w-md flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Link href="/confirmacao" className="btn-brand">
            {t("nav.rsvp")}
          </Link>
          <Link href="/lista" className="btn-outline">
            {t("hero.ctaGifts")}
          </Link>
        </div>

        <div className="mt-10">
          <Countdown
            targetDate={WEDDING_DATE}
            labels={{
              days: t("hero.countdown.days"),
              hours: t("hero.countdown.hours"),
              min: t("hero.countdown.min"),
              sec: t("hero.countdown.sec"),
            }}
          />
        </div>
      </div>
    </section>
  );
}
