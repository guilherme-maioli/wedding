import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import InviteOpening from "@/components/invite/InviteOpening";
import Footer from "@/components/Footer";
import HomeContent from "@/components/HomeContent";

export default function Home() {
  return (
    <>
      <InviteOpening />
      <Navbar />
      <main>
        <HeroSection />
        <HomeContent />
      </main>
      <Footer />
    </>
  );
}
