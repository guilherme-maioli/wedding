"use client";

import { usePathname } from "next/navigation";
import Monogram from "./Monogram";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const isHome = usePathname() === "/";

  return (
    <footer className="bg-limestone px-6 py-14 text-center text-ink-soft">
      <Monogram className="text-4xl text-brick" />
      <p className="mt-4 font-sans text-sm">Jessica &amp; Guilherme, 02.10.2027</p>
      {isHome && (
        <a href="#convite" className="link mt-3 inline-block py-2 text-sm">
          {t("invite.replay")}
        </a>
      )}
    </footer>
  );
}
