import Image from "next/image";

interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

// Adicione suas fotos aqui. Coloque os arquivos em public/fotos/
const photos: Photo[] = [
  // { src: "/fotos/foto1.jpg", alt: "Jessica e Guilherme", width: 800, height: 1200 },
  // { src: "/fotos/foto2.jpg", alt: "Ensaio", width: 1200, height: 800 },
];

export default function PhotoGallery() {
  if (photos.length === 0) {
    return (
      <div className="text-center py-20 text-stone-400 font-sans text-sm">
        Fotos em breve...
      </div>
    );
  }

  return (
    <div className="columns-2 md:columns-3 gap-4 space-y-4">
      {photos.map((photo, i) => (
        <div key={i} className="break-inside-avoid overflow-hidden">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            className="w-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      ))}
    </div>
  );
}
