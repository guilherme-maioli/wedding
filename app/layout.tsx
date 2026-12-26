import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import LanguageModal from "@/components/LanguageModal";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Jessica & Guilherme — 02.10.2027",
  description: "Celebre conosco o nosso casamento em 02 de outubro de 2027 na Fazenda Seringueira.",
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
      className={`${cormorant.variable} ${lato.variable}`}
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
