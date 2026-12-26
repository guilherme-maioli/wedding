import type { Metadata } from "next";
import { Lato, Marcellus } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import LanguageModal from "@/components/LanguageModal";

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  variable: "--font-sans",
});

// Pierson has no ç, Ç, º, ª or ·. Marcellus, close in shape, fills in just
// those characters: it sits after Pierson in every heading font stack.
const glyphs = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-glyphs",
  adjustFontFallback: false,
});

const pierson = localFont({
  src: [
    { path: "./fonts/pierson-thin.ttf", weight: "200" },
    { path: "./fonts/pierson-light.ttf", weight: "300" },
    { path: "./fonts/pierson-regular.ttf", weight: "400" },
  ],
  variable: "--font-display",
  // Pierson's í is drawn with a grave accent (like ì): leave U+00ED out so
  // Marcellus supplies it, as it does for the characters Pierson lacks.
  declarations: [{ prop: "unicode-range", value: "U+0000-00EC, U+00EE-FFFF" }],
  // Without this Next adds a metric-matched Arial right after Pierson, which
  // would catch the missing characters before Marcellus.
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Jessica & Guilherme — 02.10.2027",
  description: "Celebre conosco o nosso casamento em 02 de outubro de 2027 no Espaço Seringueira.",
  openGraph: {
    title: "Jessica & Guilherme — 02.10.2027",
    description: "Celebre conosco o nosso casamento em 02 de outubro de 2027.",
    type: "website",
  },
};

// Runs before first paint so returning guests never see the envelope flash by.
const markReturning =
  'try{if(localStorage.getItem("locale"))document.documentElement.dataset.returning=""}catch(e){}';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${lato.variable} ${pierson.variable} ${glyphs.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: markReturning }} />
        <noscript>
          <style>{".invite{display:none}"}</style>
        </noscript>
      </head>
      <body>
        <LanguageProvider>
          <LanguageModal />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
