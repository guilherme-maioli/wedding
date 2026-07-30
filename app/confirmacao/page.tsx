import Navbar from "@/components/Navbar";
import RsvpFlow from "@/components/RsvpFlow";

export const metadata = {
  title: "Confirmação de Presença — Jessica & Guilherme",
};

export default function ConfirmacaoPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 px-6 min-h-screen bg-stone-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-4">
              Jessica & Guilherme
            </p>
            <h1 className="section-title mb-4">Confirmar Presença</h1>
            <div className="section-divider" />
          </div>
          <RsvpFlow />
        </div>
      </main>
      <footer className="py-10 text-center font-sans text-xs tracking-widest uppercase text-stone-300 border-t border-stone-100">
        Jessica & Guilherme · 02.10.2027
      </footer>
    </>
  );
}
