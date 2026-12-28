"use client";

import Image from "next/image";
import Link from "next/link";
import Monogram from "./Monogram";
import Journey from "./journey/Journey";
import AddToCalendar from "./AddToCalendar";
import { useLanguage } from "@/context/LanguageContext";

const MAP_URL =
  "https://www.google.com/maps/place/Espa%C3%A7o+Seringueira/@-22.7939981,-47.6470158,17z/data=!3m1!4b1!4m6!3m5!1s0x94c63a619a9c3ae9:0x5fdf76798d7e7be8!8m2!3d-22.7939981!4d-47.6470158!16s%2Fg%2F11btwvs_v0";

// Each FAQ row, in the order of home.faq.items, with the link (if any) shown under its answer.
const FAQ_LINKS = [null, null, "rsvp", "map", null, "gifts"] as const;

// Line drawings for the order of the day: arrival, rings, two glasses, dinner with music, moon.
const TIMELINE_ICONS = [
  <g key="a">
    <path d="M20 33s-9-8.6-9-15.5a9 9 0 0 1 18 0C29 24.4 20 33 20 33Z" />
    <circle cx="20" cy="17.5" r="3.2" />
  </g>,
  <g key="r">
    <circle cx="16" cy="23" r="7" />
    <circle cx="24.5" cy="23" r="7" />
    <path d="m21.5 10.5 3 3.2 3-3.2-1.4-2h-3.2z" />
  </g>,
  <g key="c">
    <path d="M10.5 9h7l-.6 7.3a2.9 2.9 0 0 1-5.8 0zM14 19.2V30M10.8 30h6.4" />
    <path d="M22.5 9h7l-.6 7.3a2.9 2.9 0 0 1-5.8 0zM26 19.2V30M22.8 30h6.4" />
    <path d="M18.6 6.5 20 4.6M21.4 6.5 20 4.6" />
  </g>,
  <g key="d">
    <path d="M9 7v7.5a2.5 2.5 0 0 0 5 0V7M11.5 7v26M21 33V7c2.8 1.4 4 4.6 4 8.5V20h-4" />
    <path d="M31.5 9.5v9.2" />
    <circle cx="29.6" cy="19.2" r="1.9" />
    <path d="M31.5 9.5l3-1v3l-3 1" />
  </g>,
  <g key="e">
    <path d="M27 27.5A10 10 0 1 1 19.5 10a8 8 0 0 0 7.5 17.5Z" />
    <path d="M28 9.5v3M26.5 11h3M31.5 16.5v2M30.5 17.5h2" />
  </g>,
];

// Line drawings for the dress code: a hanger, sun and moon, a light swatch struck through.
const DRESS_ICONS = [
  <path key="h" d="M17.5 11.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1 1-1.1 1.8v1.2M20 16.7 5.6 26.4c-1.2.8-.6 2.6.8 2.6h27.2c1.4 0 2-1.8.8-2.6L20 16.7" />,
  <g key="w">
    <circle cx="15" cy="16" r="5" />
    <path d="M15 7v2M15 23v2M6 16h2M22 16h2M8.6 9.6l1.4 1.4M20 21l1.4 1.4M8.6 22.4 10 21M20 11l1.4-1.4" />
    <path d="M31.5 24.5a5.5 5.5 0 1 1-6-6.6 4.4 4.4 0 0 0 6 6.6Z" />
  </g>,
  <g key="c">
    <circle cx="20" cy="20" r="10" />
    <path d="M12.9 27.1 27.1 12.9" />
  </g>,
];

export default function HomeContent() {
  const { t } = useLanguage();

  const details = [
    { label: t("home.event.dateLabel"), value: "02.10.2027" },
    { label: t("home.event.timeLabel"), value: "16h00" },
    { label: t("home.event.venueLabel"), value: t("hero.venue") },
  ];

  return (
    <>
      <section id="inicio" className="scroll-mt-16 bg-sand px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[2fr_3fr]">
          <h2 className="section-title">{t("home.event.title")}</h2>
          <div>
            <dl className="divide-y divide-brand-light border-y border-brand-light">
              {details.map((d) => (
                <div key={d.label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-base font-light text-ink-soft">{d.label}</dt>
                  <dd className="text-right font-sans text-xl font-light text-ink md:text-2xl">{d.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-1">
              <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
                {t("home.event.viewMap")}
              </a>
              <AddToCalendar />
            </div>
          </div>
        </div>
      </section>

      {/* The order of the day: icons strung on a fine line, across on desktop, down on phones. */}
      <section id="cronograma" aria-labelledby="timeline-title" className="scroll-mt-16 bg-sand px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-brand-dark">{t("home.timeline.eyebrow")}</p>
          <h2 id="timeline-title" className="section-title mt-2">{t("home.timeline.title")}</h2>
        </div>
        <ol className="relative mx-auto mt-12 grid max-w-md gap-9 md:mt-14 md:max-w-6xl md:grid-cols-5 md:gap-6">
          {TIMELINE_ICONS.map((icon, i) => (
            <li key={i} className="relative grid grid-cols-[3.5rem_1fr] items-start gap-x-5 md:flex md:flex-col md:items-center md:text-center">
              {/* Thread to the next step: down on phones, across on desktop. */}
              {i < TIMELINE_ICONS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-7 top-14 h-[calc(100%+2.25rem-3.5rem)] w-px bg-brand-light md:left-[calc(50%+1.75rem)] md:top-7 md:h-px md:w-[calc(100%-3.5rem+1.5rem)]"
                />
              )}
              <span className="relative grid h-14 w-14 place-items-center rounded-full border border-brand-light bg-ivory text-brand">
                <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {icon}
                </svg>
              </span>
              <div className="pt-1 md:pt-0">
                <p className="font-sans text-2xl font-light tabular-nums text-ink md:mt-5">{t(`home.timeline.items.${i}.time`)}</p>
                <h3 className="mt-1 font-serif text-2xl text-ink">{t(`home.timeline.items.${i}.title`)}</h3>
                <p className="mt-2 max-w-[16rem] font-sans text-base font-light leading-relaxed text-ink-soft md:mx-auto">{t(`home.timeline.items.${i}.text`)}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-center font-sans text-sm font-light italic text-ink-soft">{t("home.timeline.note")}</p>
      </section>

      {/* Dress code: a cotton-paper card, like an insert in the invitation, with three drawn notes. */}
      <section id="vestimenta" aria-labelledby="dress-title" className="scroll-mt-16 bg-sand px-6 pb-20 md:pb-28">
        <div className="dress-card mx-auto max-w-5xl px-6 py-14 text-center md:px-14 md:py-16">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-brand-dark">{t("home.dress.eyebrow")}</p>
          <h2 id="dress-title" className="section-title mt-2">{t("home.dress.title")}</h2>
          <ul className="mt-10 grid gap-10 md:mt-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-brand-light">
            {DRESS_ICONS.map((icon, i) => (
              <li key={i} className="flex flex-col items-center md:px-8">
                <svg viewBox="0 0 40 40" className="h-11 w-11 text-brand" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {icon}
                </svg>
                <p className="mt-4 font-sans text-xs uppercase tracking-[0.25em] text-ink-soft">{t(`home.dress.items.${i}.label`)}</p>
                <p className="mt-2 font-serif text-3xl text-ink">{t(`home.dress.items.${i}.value`)}</p>
                <p className="mt-3 max-w-[18rem] font-sans text-base font-light leading-relaxed text-ink-soft">{t(`home.dress.items.${i}.text`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Journey />

      <Link href="/fotos" className="group relative block h-[60svh] min-h-80 overflow-hidden">
        <Image
          src="/fotos/web/32.jpg"
          alt={t("photos.alt.32")}
          fill
          sizes="100vw"
          className="object-cover object-[50%_8%]"
        />
        <div className="scallop absolute inset-x-0 -top-px text-white" />
        <div className="scallop absolute inset-x-0 -bottom-px rotate-180 text-ivory" />
        <span className="absolute bottom-10 left-1/2 inline-flex -translate-x-1/2 items-center whitespace-nowrap rounded-full bg-ivory px-7 py-3 text-base text-brick transition-colors group-hover:bg-white">
          {t("hero.ctaPhotos")}
        </span>
      </Link>

      <section className="px-6 py-20 text-center md:py-28">
        <Monogram className="text-6xl text-brand" />
        <h2 className="section-title mt-6">{t("home.rsvp.title")}</h2>
        <p className="mx-auto mb-8 mt-4 max-w-md text-base font-light leading-relaxed text-ink-soft">{t("rsvp.deadline")}</p>
        <Link href="/confirmacao" className="btn-brand">
          {t("nav.rsvp")}
        </Link>
      </section>

      {/* Questions guests ask: native disclosure rows; several can be open at once. */}
      <section id="dudas" aria-labelledby="faq-title" className="scroll-mt-16 bg-sand px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-5xl items-start gap-10 md:grid-cols-[2fr_3fr] md:gap-12">
          <div className="md:sticky md:top-28">
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-brand-dark">{t("home.faq.eyebrow")}</p>
            <h2 id="faq-title" className="section-title mt-2">{t("home.faq.title")}</h2>
          </div>
          <div className="border-t border-brand-light">
            {FAQ_LINKS.map((link, i) => (
              <details key={i} className="faq group border-b border-brand-light">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-sans text-lg text-ink transition-colors hover:text-brick md:text-xl">
                  {t(`home.faq.items.${i}.q`)}
                  <span aria-hidden="true" className="relative h-3.5 w-3.5 shrink-0 text-brand">
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                    <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-300 group-open:rotate-90 group-open:scale-y-0" />
                  </span>
                </summary>
                <div className="pb-6 pr-10">
                  <p className="font-sans text-base font-light leading-relaxed text-ink-soft">{t(`home.faq.items.${i}.a`)}</p>
                  {link === "map" && (
                    <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block py-1">{t("home.faq.links.map")}</a>
                  )}
                  {(link === "rsvp" || link === "gifts") && (
                    <Link href={link === "rsvp" ? "/confirmacao" : "/lista"} className="link mt-3 inline-block py-1">{t(`home.faq.links.${link}`)}</Link>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-dark px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[2fr_3fr]">
          <h2 className="section-title text-ivory">{t("home.gifts.title")}</h2>
          <div>
            <p className="mb-8 max-w-xl text-lg font-light leading-relaxed text-ivory">{t("home.gifts.description")}</p>
            <Link href="/lista" className="inline-flex rounded-full bg-ivory px-7 py-3 text-base text-brick-dark transition-colors hover:bg-white">
              {t("home.gifts.cta")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
