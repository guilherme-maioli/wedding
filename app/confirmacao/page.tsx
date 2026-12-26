import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RsvpFlow from "@/components/RsvpFlow";
import RsvpHeader from "@/components/RsvpHeader";

export const metadata = {
  title: "Confirmação de Presença — Jessica & Guilherme",
};

export default function ConfirmacaoPage() {
  return (
    <>
      <Navbar />
      <main className="px-6 pb-24 pt-32 min-h-svh">
        <div className="max-w-5xl mx-auto">
          <RsvpHeader />
          <RsvpFlow />
        </div>
      </main>
      <Footer />
    </>
  );
}
