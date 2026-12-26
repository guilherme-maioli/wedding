"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const START = "20271002T190000Z";
const END = "20271003T030000Z";
const LOCATION = "Espaço Seringueira, Piracicaba - SP, Brasil";

/** "Add to calendar": Google Calendar, or the .ics file for Apple Calendar and Outlook. */
export default function AddToCalendar() {
  const { t, locale } = useLanguage();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const google = () => {
    const q = new URLSearchParams({
      action: "TEMPLATE",
      text: t("calendar.title"),
      dates: `${START}/${END}`,
      location: LOCATION,
      details: `${t("calendar.details")} ${window.location.origin}`,
    });
    return `https://calendar.google.com/calendar/render?${q}`;
  };

  const item = "block w-full px-5 py-3 text-left font-sans text-base text-ink transition-colors hover:bg-sand";

  return (
    <div ref={box} className="relative inline-block">
      <button
        type="button"
        className="link inline-flex items-center gap-2 py-2"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
          <rect x="3" y="4.5" width="14" height="12" rx="1.5" />
          <path d="M3 8.5h14M7 2.8v3.2M13 2.8v3.2" />
        </svg>
        {t("calendar.add")}
      </button>
      {open && (
        <div className="absolute left-0 top-full z-20 mt-2 min-w-56 overflow-hidden rounded-2xl border border-line bg-ivory py-1 shadow-[0_14px_32px_-12px_rgb(75_79_63/0.35)]">
          <a className={item} href={`/boda.ics?lang=${locale}`} onClick={() => setOpen(false)}>
            {t("calendar.apple")}
          </a>
          <a
            className={item}
            href="https://calendar.google.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.currentTarget.href = google();
              setOpen(false);
            }}
          >
            Google Calendar
          </a>
        </div>
      )}
    </div>
  );
}
