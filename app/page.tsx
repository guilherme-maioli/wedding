import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />

        {/* Informações do evento */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-2xl mx-auto text-center">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-4">O Grande Dia</p>
            <h2 className="section-title mb-4">Detalhes do Casamento</h2>
            <div className="section-divider" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
              <div>
                <p className="font-serif text-2xl text-stone-600 mb-1">02.10.2027</p>
                <p className="font-sans text-xs tracking-widest uppercase text-stone-400">Data</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-stone-600 mb-1">17h00</p>
                <p className="font-sans text-xs tracking-widest uppercase text-stone-400">Horário</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-stone-600 mb-1">Fazenda Pitangueiras</p>
                <p className="font-sans text-xs tracking-widest uppercase text-stone-400">Local</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Lista de Presentes */}
        <section className="py-20 px-6 bg-stone-50">
          <div className="max-w-2xl mx-auto text-center">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-4">Presentear</p>
            <h2 className="section-title mb-4">Lista de Presentes</h2>
            <div className="section-divider" />
            <p className="font-sans text-stone-500 text-sm leading-relaxed mt-6 mb-8 max-w-md mx-auto">
              Sua presença já é o maior presente. Mas se quiser nos mimar, preparamos uma lista especial de coisas que vão tornar nossa nova vida juntos ainda mais bonita.
            </p>
            <Link href="/lista" className="btn-brand">
              Ver Lista de Presentes
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-10 text-center font-sans text-xs tracking-widest uppercase text-stone-300 border-t border-stone-100">
        Jessica & Guilherme · 02.10.2027
      </footer>
    </>
  );
}
