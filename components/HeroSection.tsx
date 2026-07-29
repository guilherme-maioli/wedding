"use client";

import Link from "next/link";
import Countdown from "./Countdown";

const WEDDING_DATE = new Date("2027-10-02T17:00:00-03:00");

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 bg-stone-50">
      {/* Decorative line */}
      <div className="w-px h-16 bg-brand-light mb-8" />

      <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-6">
        Casamento
      </p>

      <h1 className="font-serif font-light text-5xl md:text-7xl text-stone-700 leading-tight mb-4">
        Jessica
        <span className="block text-brand text-4xl md:text-5xl my-2">&</span>
        Guilherme
      </h1>

      <div className="section-divider w-32 my-6" />

      <div className="font-sans text-sm tracking-widest uppercase text-stone-500 space-y-1 mb-10">
        <p>02 de outubro de 2027 · 17h00</p>
        <p>Fazenda Pitangueiras</p>
      </div>

      <Countdown targetDate={WEDDING_DATE} />

      <div className="flex flex-col sm:flex-row gap-4 mt-10">
        <Link href="/lista" className="btn-brand">
          Lista de Presentes
        </Link>
        <Link href="/fotos" className="btn-outline">
          Nossas Fotos
        </Link>
      </div>

      <div className="w-px h-16 bg-brand-light mt-12" />
    </section>
  );
}
