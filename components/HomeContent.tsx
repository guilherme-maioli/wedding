"use client";

import Image from "next/image";
import Link from "next/link";
import Callas from "./Callas";
import { useLanguage } from "@/context/LanguageContext";

const MAP_URL =
  "https://www.google.com/maps/place/Espa%C3%A7o+Seringueira/@-22.7939981,-47.6470158,17z/data=!3m1!4b1!4m6!3m5!1s0x94c63a619a9c3ae9:0x5fdf76798d7e7be8!8m2!3d-22.7939981!4d-47.6470158!16s%2Fg%2F11btwvs_v0";

export default function HomeContent() {
  const { t } = useLanguage();

  const details = [
    { label: t("home.event.dateLabel"), value: "02.10.2027" },
    { label: t("home.event.timeLabel"), value: "17h00" },
    { label: t("home.event.venueLabel"), value: t("hero.venue") },
  ];

  return (
    <>
      <section className="bg-limestone px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[2fr_3fr]">
          <h2 className="section-title">{t("home.event.title")}</h2>
          <div>
            <dl className="divide-y divide-brand-light border-y border-brand-light">
              {details.map((d) => (
                <div key={d.label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-base text-ink-soft">{d.label}</dt>
                  <dd className="text-right font-serif text-2xl font-medium text-ink md:text-3xl">{d.value}</dd>
                </div>
              ))}
            </dl>
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="link mt-5 inline-block py-2">
              {t("home.event.viewMap")}
            </a>
          </div>
        </div>
      </section>

      <Link href="/fotos" className="group relative block h-[60svh] min-h-80 overflow-hidden">
        <Image
          src="/fotos/web/32.jpg"
          alt={t("photos.alt.32")}
          fill
          sizes="100vw"
          className="object-cover object-[50%_8%]"
        />
        <div className="scallop absolute inset-x-0 -top-px text-limestone" />
        <div className="scallop absolute inset-x-0 -bottom-px rotate-180 text-ivory" />
        <span className="btn-brand absolute bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap group-hover:bg-brick-dark">
          {t("hero.ctaPhotos")}
        </span>
      </Link>

      <section className="px-6 py-20 text-center md:py-28">
        <Callas className="mx-auto w-40 text-[#7a7c52]" />
        <h2 className="section-title mt-6">{t("home.rsvp.title")}</h2>
        <p className="mx-auto mb-8 mt-4 max-w-md text-base leading-relaxed text-ink-soft">{t("rsvp.deadline")}</p>
        <Link href="/confirmacao" className="btn-brand">
          {t("nav.rsvp")}
        </Link>
      </section>

      <section className="bg-brand px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[2fr_3fr]">
          <h2 className="section-title">{t("home.gifts.title")}</h2>
          <div>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-[#33211a]">{t("home.gifts.description")}</p>
            <Link href="/lista" className="inline-flex bg-ivory px-6 py-3 text-base text-brick-dark transition-colors hover:bg-white">
              {t("home.gifts.cta")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
