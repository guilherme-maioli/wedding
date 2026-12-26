"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Monogram from "./Monogram";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/lib/i18n";

const SHORT: Record<Locale, string> = { "pt-BR": "PT", es: "ES" };
const LOCALES_LIST: Locale[] = ["pt-BR", "es"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { t, locale, setLocale } = useLanguage();

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/fotos", label: t("nav.photos") },
    { href: "/lista", label: t("nav.gifts") },
    { href: "/confirmacao", label: t("nav.rsvp") },
  ];

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="fixed top-0 w-full z-50 bg-ivory border-b border-line">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" aria-label={t("nav.home")} className="py-2 text-brick">
          <Monogram className="text-3xl" />
        </Link>

        {/* Desktop links + flag switcher */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isCurrent(l.href) ? "page" : undefined}
                  className="py-2 text-base text-ink underline-offset-8 decoration-brand transition-colors hover:text-brick aria-[current=page]:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 border-l border-line pl-4">
            {LOCALES_LIST.map((loc) => (
              <button
                key={loc}
                onClick={() => setLocale(loc)}
                aria-label={loc === "pt-BR" ? "Português" : "Español"}
                aria-pressed={locale === loc}
                className="p-2 text-sm text-ink-soft hover:text-brick aria-pressed:font-bold aria-pressed:text-brick"
              >
                {SHORT[loc]}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden -mr-3 p-3 text-ink"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-ivory border-t border-line px-6 py-4">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isCurrent(l.href) ? "page" : undefined}
                  className="block py-3 font-serif text-2xl text-ink aria-[current=page]:text-brick"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 mt-4 pt-3 border-t border-line">
            {LOCALES_LIST.map((loc) => (
              <button
                key={loc}
                onClick={() => { setLocale(loc); setOpen(false); }}
                aria-label={loc === "pt-BR" ? "Português" : "Español"}
                aria-pressed={locale === loc}
                className="px-3 py-3 text-base text-ink-soft aria-pressed:font-bold aria-pressed:text-brick"
              >
                {SHORT[loc]}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
