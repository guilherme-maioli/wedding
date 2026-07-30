import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HomeContent from "@/components/HomeContent";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <HomeContent />
      </main>
      <footer className="py-10 text-center font-sans text-xs tracking-widest uppercase text-stone-300 border-t border-stone-100">
        Jessica & Guilherme · 02.10.2027
      </footer>
    </>
  );
}
