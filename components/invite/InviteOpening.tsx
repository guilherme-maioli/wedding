"use client";

import { useEffect, useRef, useState } from "react";
import CoupleNames from "../CoupleNames";
import GateReveal from "./GateReveal";
import { CARD_EDGE } from "./shapes";
import { playGate, playOpening, setSoundEnabled, soundEnabled } from "./sound";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/lib/i18n";
import "./invite.css";

const HASH = "#convite";

/** The envelope lining: the farm toile, repeated as wallpaper. */
function Liner({ id }: { id: string }) {
  return (
    <pattern id={id} width="420" height="280" patternUnits="userSpaceOnUse">
      <image href="/brand/toile.jpg" width="420" height="280" preserveAspectRatio="none" />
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
  // Step 1 shows only the envelope; tapping it asks for the language (step 2).
  const [asked, setAsked] = useState(false);
  // Step 3: the card stays out until the guest taps "Ver mais detalhes"; then the
  // gatefold cover opens onto the watercolour and fades into the site.
  const [leaving, setLeaving] = useState(false);
  const firstChoice = useRef<HTMLButtonElement>(null);
  // Paper and wax sounds; the guest can switch them off, and the choice is kept.
  const [sound, setSound] = useState(true);
  useEffect(() => setSound(soundEnabled()), []);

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

  useEffect(() => {
    if (asked) firstChoice.current?.focus({ preventScroll: true });
  }, [asked]);

  // Fetch the watercolour while the card is out, so the gatefold window is never empty.
  useEffect(() => {
    if (opening) new Image().src = "/brand/acuarela.jpg";
  }, [opening]);

  function finish() {
    setOpening(false);
    setAsked(false);
    setLeaving(false);
    setReplay(false);
    if (window.location.hash === HASH) {
      history.replaceState(null, "", window.location.pathname);
    }
    toTop();
  }

  // The site scrolls smoothly (globals.css); here it must jump, unseen.
  function toTop() {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }

  // With reduced motion the CSS jumps straight to the opened card.
  function open(locale: Locale) {
    playOpening();
    setOpening(true);
    setLocale(locale);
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
      data-asked={asked || undefined}
      data-leaving={leaving || undefined}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget && e.animationName === "invite-leave") finish();
      }}
    >
      <div className="invite-stage">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <Liner id="inv-liner" />
            {/* Handmade cotton paper over every piece: 90% on the envelope, 50% on the card. */}
            <pattern id="inv-paper" width="680" height="680" patternUnits="userSpaceOnUse">
              <image href="/brand/algodon.svg" width="680" height="680" />
            </pattern>
            <linearGradient id="inv-l"><stop stopColor="#fff" stopOpacity=".25" /><stop offset="1" stopColor="#5f6450" stopOpacity=".1" /></linearGradient>
            <linearGradient id="inv-r" x1="1" x2="0"><stop stopColor="#5f6450" stopOpacity=".04" /><stop offset="1" stopColor="#5f6450" stopOpacity=".14" /></linearGradient>
            <linearGradient id="inv-b" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor="#fff" stopOpacity=".05" /></linearGradient>
            <linearGradient id="inv-f" x2="0" y2="1"><stop stopColor="#5f6450" stopOpacity=".06" /><stop offset="1" stopColor="#fff" stopOpacity=".35" /></linearGradient>
            {/* Light comes from the top left: flaps cast a tight contact shadow plus a soft one down and to the right. */}
            <filter id="inv-cast" x="-20%" y="-20%" width="140%" height="160%">
              <feDropShadow dx="1.5" dy="2.5" stdDeviation="2" floodColor="#3c4030" floodOpacity=".16" />
              <feDropShadow dx="5" dy="10" stdDeviation="12" floodColor="#3c4030" floodOpacity=".12" />
            </filter>
            <filter id="inv-lift" x="-20%" y="-20%" width="140%" height="170%">
              <feDropShadow dx="2" dy="3" stdDeviation="2.5" floodColor="#3c4030" floodOpacity=".2" />
              <feDropShadow dx="8" dy="18" stdDeviation="18" floodColor="#3c4030" floodOpacity=".14" />
            </filter>
            {/* The card inside makes the envelope pillow: a brighter middle, edges falling off into shade. */}
            <radialGradient id="inv-bulge" gradientUnits="userSpaceOnUse" cx="360" cy="470" r="700">
              <stop stopColor="#fff" stopOpacity=".16" />
              <stop offset=".55" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#3c4030" stopOpacity=".12" />
            </radialGradient>
            {/* Rolled folds on the outer edges: lit on the left and top, shaded on the right and bottom. */}
            <linearGradient id="inv-fold-l" gradientUnits="userSpaceOnUse" x1="0" x2="22"><stop stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
            <linearGradient id="inv-fold-r" gradientUnits="userSpaceOnUse" x1="800" x2="776"><stop stopColor="#3c4030" stopOpacity=".16" /><stop offset="1" stopColor="#3c4030" stopOpacity="0" /></linearGradient>
            <linearGradient id="inv-fold-b" gradientUnits="userSpaceOnUse" x1="0" y1="1080" x2="0" y2="1056"><stop stopColor="#3c4030" stopOpacity=".14" /><stop offset="1" stopColor="#3c4030" stopOpacity="0" /></linearGradient>
            <linearGradient id="inv-fold-t" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="20"><stop stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          </defs>
        </svg>

        {!asked && (
          <button
            type="button"
            className="invite-tap"
            aria-label="Abrir convite / Abrir invitación"
            onClick={() => setAsked(true)}
          />
        )}

        <div className="invite-env invite-back">
          <svg viewBox="0 0 800 1080">
            <path d="M0 0H800V1080H0Z" fill="var(--env)" />
            <path d="M0 0H800V1080H0Z" fill="url(#inv-paper)" opacity=".9" />
            <path d="M26 0H774V1040H26Z" fill="url(#inv-liner)" />
            <path d="M26 0H774V1040H26Z" fill="#4b4f3f" opacity=".1" />
          </svg>
        </div>

        <div className="invite-env invite-flap-in">
          <svg viewBox="0 0 800 560">
            <path d="M0 560H800L414 36Q400 16 386 36Z" fill="var(--env)" />
            <path d="M0 560H800L414 36Q400 16 386 36Z" fill="url(#inv-paper)" opacity=".9" />
            <path d="M52 560H748L410 102Q400 88 390 102Z" fill="url(#inv-liner)" />
          </svg>
        </div>

        <div className="invite-card">
          <svg viewBox="0 0 720 1040" className="absolute inset-0 overflow-visible">
            <defs>
              <clipPath id="inv-card-clip"><path d={CARD_EDGE} /></clipPath>
              {/* Same top-left light as the envelope: a brighter corner, the far corner a touch in shade. */}
              <linearGradient id="inv-card-light" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="720" y2="1040">
                <stop stopColor="#fff" stopOpacity=".35" />
                <stop offset=".45" stopColor="#fff" stopOpacity="0" />
                <stop offset="1" stopColor="#5f6450" stopOpacity=".07" />
              </linearGradient>
              <filter id="inv-card-edge" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="5" /></filter>
            </defs>
            {/* Thick cotton stock: its cut edge shows below and to the right. */}
            <path d={CARD_EDGE} fill="#ddd4c3" transform="translate(1.6 3)" />
            <path d={CARD_EDGE} fill="#fcf8f2" />
            <path d={CARD_EDGE} fill="url(#inv-paper)" opacity=".5" />
            <g clipPath="url(#inv-card-clip)">
              <path d={CARD_EDGE} fill="url(#inv-card-light)" />
              {/* Handmade sheets are a little denser, and darker, along their edges. */}
              <path d={CARD_EDGE} fill="none" stroke="#a89c86" strokeOpacity=".22" strokeWidth="18" filter="url(#inv-card-edge)" />
            </g>
            {/* The top-left of the cut edge catches the light. */}
            <path d={CARD_EDGE} fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1.2" transform="translate(-.6 -.8)" clipPath="url(#inv-card-clip)" />
          </svg>
          <div className="invite-copy">
            <CoupleNames className="invite-names" />
            <p className="invite-detail">{t("invite.card.date")}</p>
            <p className="invite-detail">{t("invite.card.time")}</p>
            <p className="invite-detail">{t("invite.card.venue")}</p>
            <p className="invite-detail">{t("invite.card.place")}</p>
            {opening && (
              <button type="button" className="invite-more" onClick={() => {
                  toTop();
                  playGate();
                  setLeaving(true);
                }}>
                {t("invite.details")}
              </button>
            )}
          </div>
        </div>

        <div className="invite-env invite-front">
          <svg viewBox="0 0 800 1080">
            {/* Four flaps whose tips meet at the centre (400, 540), like a real envelope. */}
            <path d="M0 0H6L390 530Q398 540 390 550L6 1080H0Z" fill="var(--env)" />
            <path d="M0 0H6L390 530Q398 540 390 550L6 1080H0Z" fill="url(#inv-paper)" opacity=".9" />
            <path d="M0 0H6L390 530Q398 540 390 550L6 1080H0Z" fill="url(#inv-l)" />
            <path d="M800 0H794L410 530Q402 540 410 550L794 1080H800Z" fill="var(--env)" />
            <path d="M800 0H794L410 530Q402 540 410 550L794 1080H800Z" fill="url(#inv-paper)" opacity=".9" />
            <path d="M800 0H794L410 530Q402 540 410 550L794 1080H800Z" fill="url(#inv-r)" />
            <path filter="url(#inv-cast)" d="M0 1080L386 556Q400 538 414 556L800 1080Z" fill="var(--env)" />
            <path d="M0 1080L386 556Q400 538 414 556L800 1080Z" fill="url(#inv-paper)" opacity=".9" />
            <path d="M0 1080L386 556Q400 538 414 556L800 1080Z" fill="url(#inv-b)" />
            {/* Cut edges: the left one catches the light, the right one turns away from it. */}
            <path d="M0 1080L386 556Q400 538 414 556" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.4" />
            <path d="M414 556L800 1080" fill="none" stroke="var(--env-crease)" strokeWidth="1" />
            <rect width="800" height="1080" fill="url(#inv-bulge)" />
            <rect width="24" height="1080" fill="url(#inv-fold-l)" />
            <rect x="776" width="24" height="1080" fill="url(#inv-fold-r)" />
            <rect y="1056" width="800" height="24" fill="url(#inv-fold-b)" />
          </svg>
        </div>

        <div className="invite-env invite-flap-out">
          <svg viewBox="0 0 800 560">
            <path filter="url(#inv-lift)" d="M0 0H800L414 524Q400 544 386 524Z" fill="var(--env)" />
            <path d="M0 0H800L414 524Q400 544 386 524Z" fill="url(#inv-paper)" opacity=".9" />
            <path d="M0 0H800L414 524Q400 544 386 524Z" fill="url(#inv-f)" />
            <path d="M0 0H800L414 524Q400 544 386 524Z" fill="url(#inv-bulge)" />
            <path d="M0 0L386 524" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="1.4" />
            <path d="M414 524L800 0" fill="none" stroke="var(--env-crease)" strokeWidth="1" />
            <rect width="800" height="20" fill="url(#inv-fold-t)" />
          </svg>
          {/* A rendered wax seal (lit height map): rounded rim, pressed disc, raised ring and letters. */}
          <div className="invite-seal">
            <img src="/brand/sello.webp" alt="" draggable={false} className="invite-seal-img" />
          </div>
        </div>
      </div>

      <button
        type="button"
        className="invite-sound"
        aria-pressed={sound}
        aria-label={sound ? "Silenciar / Silenciar sonido" : "Ativar som / Activar sonido"}
        onClick={() => {
          setSoundEnabled(!sound);
          setSound(!sound);
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" />
          {sound ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" /> : <path d="m16 9.5 5 5M21 9.5l-5 5" />}
        </svg>
      </button>

      {leaving && <GateReveal date={t("invite.card.date")} />}

      <div className="invite-choose" aria-hidden={!asked}>
        <div className="invite-choose-card">
          <p className="font-sans text-base leading-relaxed text-ink">
            Escolha o idioma para abrir
            <span className="block italic" lang="es">Elige el idioma para abrir</span>
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <button ref={firstChoice} type="button" className="btn-brand min-w-32" tabIndex={asked ? 0 : -1} onClick={() => open("pt-BR")}>
              Português
            </button>
            <button type="button" className="btn-brand min-w-32" lang="es" tabIndex={asked ? 0 : -1} onClick={() => open("es")}>
              Español
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
