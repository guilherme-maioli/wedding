"use client";

import { useEffect, useState } from "react";
import Callas from "../Callas";
import Monogram from "../Monogram";
import { CALLA, CARD_EDGE, CARD_EYELETS } from "./shapes";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/lib/i18n";
import "./invite.css";

const HASH = "#convite";

function Liner({ id }: { id: string }) {
  const flower = CALLA.map((d) => <path key={d} d={d} />);
  return (
    <pattern id={id} width="190" height="230" patternUnits="userSpaceOnUse">
      <rect width="190" height="230" fill="#f3e8dc" />
      <g fill="none" stroke="#b98d74" strokeWidth="3.4" strokeLinecap="round">
        <g transform="translate(-6 6) scale(.52) rotate(8)">{flower}</g>
        <g transform="translate(178 118) scale(-.52 .52) rotate(8)">{flower}</g>
      </g>
    </pattern>
  );
}

/**
 * First visit: a sealed envelope that opens when the guest picks a language.
 * Returning guests skip it (see the inline script in app/layout.tsx) and can
 * open it again through the #convite link in the footer.
 */
export default function InviteOpening() {
  const { t, setLocale, showModal, ready } = useLanguage();
  const [opening, setOpening] = useState(false);
  const [replay, setReplay] = useState(false);

  const visible = opening || replay || (ready ? showModal : true);

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === HASH) setReplay(true);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const lockScroll = ready && visible;
  useEffect(() => {
    if (!lockScroll) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lockScroll]);

  function finish() {
    setOpening(false);
    setReplay(false);
    if (window.location.hash === HASH) {
      history.replaceState(null, "", window.location.pathname);
    }
    window.scrollTo(0, 0);
  }

  function open(locale: Locale) {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still) setOpening(true);
    setLocale(locale);
    if (still) finish();
  }

  if (!visible) return null;

  return (
    <div
      className="invite"
      role="dialog"
      aria-modal="true"
      aria-label={t("invite.headline")}
      data-replay={replay || opening || undefined}
      data-opening={opening || undefined}
      onClick={opening ? finish : undefined}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) finish();
      }}
    >
      <div className="invite-stage" aria-hidden={!opening}>
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <Liner id="inv-liner" />
            <linearGradient id="inv-l"><stop stopColor="#fff" stopOpacity=".1" /><stop offset="1" stopColor="#5b3524" stopOpacity=".16" /></linearGradient>
            <linearGradient id="inv-r" x1="1" x2="0"><stop stopColor="#5b3524" stopOpacity=".05" /><stop offset="1" stopColor="#5b3524" stopOpacity=".2" /></linearGradient>
            <linearGradient id="inv-b" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".16" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
            <linearGradient id="inv-f" x2="0" y2="1"><stop stopColor="#5b3524" stopOpacity=".08" /><stop offset="1" stopColor="#fff" stopOpacity=".2" /></linearGradient>
            <radialGradient id="inv-wax" cx=".36" cy=".3" r=".85"><stop stopColor="#b87058" /><stop offset=".55" stopColor="#96523c" /><stop offset="1" stopColor="#74392a" /></radialGradient>
            <filter id="inv-soft" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="9" floodColor="#4a2a1c" floodOpacity=".34" /></filter>
          </defs>
        </svg>

        <div className="invite-env invite-back">
          <svg viewBox="0 0 800 1080">
            <path d="M0 0H800V1068Q800 1080 788 1080H12Q0 1080 0 1068Z" fill="var(--brand)" />
            <path d="M26 0H774V1040H26Z" fill="url(#inv-liner)" />
            <path d="M26 0H774V1040H26Z" fill="#5b3524" opacity=".16" />
          </svg>
        </div>

        <div className="invite-env invite-flap-in">
          <svg viewBox="0 0 800 480">
            <path d="M0 480H800L434 32Q400 -8 366 32Z" fill="var(--brand)" />
            <path d="M52 480H748L426 78Q400 48 374 78Z" fill="url(#inv-liner)" />
          </svg>
        </div>

        <div className="invite-card">
          <svg viewBox="0 0 720 1040" className="absolute inset-0">
            <path d={CARD_EDGE} fill="#fcf8f2" />
            <path d={CARD_EYELETS} fill="#cdb29f" />
          </svg>
          <div className="invite-copy">
            <p className="invite-headline">{t("invite.headline")}</p>
            <p className="invite-name">Jessica</p>
            <p className="invite-amp">&amp;</p>
            <p className="invite-name">Guilherme</p>
            <p className="invite-detail">{t("invite.date")}</p>
            <p className="invite-detail">{t("hero.venue")}</p>
            <Callas className="invite-flowers" />
          </div>
        </div>

        <div className="invite-env invite-front">
          <svg viewBox="0 0 800 1080">
            <path filter="url(#inv-soft)" d="M0 0L386 430Q400 446 400 470V1080H12Q0 1080 0 1068Z" fill="var(--brand)" />
            <path d="M0 0L386 430Q400 446 400 470V1080H12Q0 1080 0 1068Z" fill="url(#inv-l)" />
            <path d="M800 0L414 430Q400 446 400 470V1080H788Q800 1080 800 1068Z" fill="var(--brand)" />
            <path d="M800 0L414 430Q400 446 400 470V1080H788Q800 1080 800 1068Z" fill="url(#inv-r)" />
            <path filter="url(#inv-soft)" d="M4 1076L362 660Q400 618 438 660L796 1076Q792 1080 788 1080H12Q8 1080 4 1076Z" fill="var(--brand)" />
            <path d="M4 1076L362 660Q400 618 438 660L796 1076Q792 1080 788 1080H12Q8 1080 4 1076Z" fill="url(#inv-b)" />
          </svg>
        </div>

        <div className="invite-env invite-flap-out">
          <svg viewBox="0 0 800 480">
            <path filter="url(#inv-soft)" d="M0 0H800L434 448Q400 488 366 448Z" fill="var(--brand)" />
            <path d="M0 0H800L434 448Q400 488 366 448Z" fill="url(#inv-f)" />
          </svg>
          <div className="invite-seal">
            <svg viewBox="0 0 188 188" className="absolute inset-0">
              <path filter="url(#inv-soft)" d="M92 8C116 4 138 14 154 30C172 46 183 68 180 94C179 118 172 140 154 156C138 174 116 181 92 179C68 181 46 173 31 156C14 141 6 118 9 93C6 69 17 47 33 31C48 15 68 10 92 8Z" fill="url(#inv-wax)" />
              <circle cx="94" cy="94" r="63" fill="#8a4835" stroke="#c98a73" strokeOpacity=".7" strokeWidth="2" />
            </svg>
            <Monogram className="relative" />
          </div>
        </div>
      </div>

      <div className="invite-choose">
        <p className="font-serif text-xl leading-snug text-ink">
          Escolha o idioma para abrir
          <span className="block italic" lang="es">Elige el idioma para abrir</span>
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" className="btn-brand min-w-36" onClick={() => open("pt-BR")}>
            Português
          </button>
          <button type="button" className="btn-brand min-w-36" lang="es" onClick={() => open("es")}>
            Español
          </button>
        </div>
      </div>
    </div>
  );
}
