import Navbar from "@/components/Navbar";
import CoverSection from "@/components/CoverSection";
import InviteOpening from "@/components/invite/InviteOpening";
import Footer from "@/components/Footer";
import HomeContent from "@/components/HomeContent";

export default function Home() {
  return (
    <>
      <InviteOpening />
      <Navbar />
      <main>
        <CoverSection />
        <HomeContent />
      </main>
      <Footer />
    </>
  );
}
