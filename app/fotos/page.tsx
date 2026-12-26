import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PhotoGallery from "@/components/PhotoGallery";
import FotosHeader from "@/components/FotosHeader";

export const metadata = {
  title: "Fotos — Jessica & Guilherme",
};

export default function FotosPage() {
  return (
    <>
      <Navbar />
      <main className="px-6 pb-24 pt-32 min-h-svh">
        <div className="max-w-5xl mx-auto">
          <FotosHeader />
          <PhotoGallery />
        </div>
      </main>
      <Footer />
    </>
  );
}
