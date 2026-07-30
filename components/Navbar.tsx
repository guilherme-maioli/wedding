"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/lib/i18n";

const FLAG: Record<Locale, string> = { "pt-BR": "🇧🇷", es: "🇪🇸" };
const LOCALES_LIST: Locale[] = ["pt-BR", "es"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { t, locale, setLocale } = useLanguage();

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/fotos", label: t("nav.photos") },
    { href: "/lista", label: t("nav.gifts") },
    { href: "/confirmacao", label: t("nav.rsvp") },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-sm border-b border-brand-light">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-serif text-xl text-stone-700 tracking-wide">
          J & G
        </Link>

        {/* Desktop links + flag switcher */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="font-sans text-xs tracking-widest uppercase text-stone-500 hover:text-brand transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 border-l border-stone-100 pl-4">
            {LOCALES_LIST.map((loc) => (
              <button
                key={loc}
                onClick={() => setLocale(loc)}
                aria-label={loc === "pt-BR" ? "Português" : "Español"}
                className={`text-lg transition-opacity ${
                  locale === loc ? "opacity-100" : "opacity-30 hover:opacity-70"
                }`}
              >
                {FLAG[loc]}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-stone-600"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-brand-light px-6 py-4">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="font-sans text-xs tracking-widest uppercase text-stone-500 hover:text-brand"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 mt-4 pt-3 border-t border-stone-100">
            {LOCALES_LIST.map((loc) => (
              <button
                key={loc}
                onClick={() => { setLocale(loc); setOpen(false); }}
                aria-label={loc === "pt-BR" ? "Português" : "Español"}
                className={`text-xl transition-opacity ${
                  locale === loc ? "opacity-100" : "opacity-30"
                }`}
              >
                {FLAG[loc]}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
