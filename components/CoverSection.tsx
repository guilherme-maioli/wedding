"use client";

import Link from "next/link";
import Countdown from "./Countdown";
import { useLanguage } from "@/context/LanguageContext";

const WEDDING_DATE = new Date("2027-10-02T16:00:00-03:00");

/**
 * The site's cover: the watercolour of the venue, full screen, with the
 * monogram and the wedding's essentials on a soft ivory wash in the middle.
 * The gatefold of the invitation opens onto this same picture, at the same
 * size and position (.gate-art in components/invite/invite.css), so the
 * opening hands straight over to the site. Keep the two in step.
 */
export default function CoverSection() {
  const { t } = useLanguage();

  return (
    <section className="cover relative flex h-svh min-h-[40rem] flex-col items-center justify-center bg-[#f4efe4] bg-[url(/brand/acuarela.jpg)] bg-cover bg-center bg-no-repeat px-6 text-center">
      <div className="cover-wash pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative flex flex-col items-center pt-16">
        {/* The full monogram, oval frame included, in the site's green. */}
        <h1>
          <span className="sr-only">Jessica &amp; Guilherme</span>
          <span
            aria-hidden="true"
            className="cover-mono block aspect-[694/900] w-[clamp(7.5rem,min(30vw,19vh),11.5rem)] bg-brand [mask:url(/brand/monograma-completo.png)_center/contain_no-repeat] [-webkit-mask:url(/brand/monograma-completo.png)_center/contain_no-repeat]"
          />
        </h1>

        {/* The same four lines as the invitation card, in the same light Lato. */}
        <p className="mt-6 font-sans text-base font-light leading-[2] text-ink md:text-lg">
          {t("invite.card.date")}
          <span className="block">{t("invite.card.time")}</span>
          <span className="block">{t("invite.card.venue")}</span>
          <span className="block">{t("invite.card.place")}</span>
        </p>

        <div className="mt-6 flex w-full max-w-xs flex-col justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <Link href="/confirmacao" className="btn-brand">
            {t("nav.rsvp")}
          </Link>
          <Link href="/lista" className="btn-outline bg-ivory/70">
            {t("hero.ctaGifts")}
          </Link>
        </div>

        <div className="mt-7">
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

      <a
        href="#inicio"
        aria-label={t("hero.scroll")}
        className="cover-cue absolute bottom-5 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-ivory/80 text-brand-dark shadow-sm backdrop-blur-sm"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
