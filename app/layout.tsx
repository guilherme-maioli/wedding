import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import LanguageModal from "@/components/LanguageModal";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-cormorant",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "Jessica & Guilherme — 02.10.2027",
  description: "Celebre conosco o nosso casamento em 02 de outubro de 2027 na Fazenda Pitangueiras.",
  openGraph: {
    title: "Jessica & Guilherme — 02.10.2027",
    description: "Celebre conosco o nosso casamento em 02 de outubro de 2027.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${lato.variable}`}>
      <body>
        <LanguageProvider>
          <LanguageModal />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
