import Image from "next/image";

interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const photos: Photo[] = [
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-5.JPEG",  alt: "Jessica & Guilherme", width: 5464,  height: 8192 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-10.JPEG", alt: "Jessica & Guilherme", width: 7310,  height: 4876 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-32.JPEG", alt: "Jessica & Guilherme", width: 7518,  height: 5014 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-52.JPEG", alt: "Jessica & Guilherme", width: 8192,  height: 5464 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-60.JPEG", alt: "Jessica & Guilherme", width: 5464,  height: 8192 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-65.JPEG", alt: "Jessica & Guilherme", width: 4580,  height: 6866 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-66.JPEG", alt: "Jessica & Guilherme", width: 4494,  height: 6738 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-70.JPEG", alt: "Jessica & Guilherme", width: 5141,  height: 7708 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-81.JPEG", alt: "Jessica & Guilherme", width: 4696,  height: 7040 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-83.JPEG", alt: "Jessica & Guilherme", width: 7161,  height: 4776 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-84.JPEG", alt: "Jessica & Guilherme", width: 4762,  height: 7140 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-88.JPEG", alt: "Jessica & Guilherme", width: 4954,  height: 7428 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-90.JPEG", alt: "Jessica & Guilherme", width: 4954,  height: 7428 },
  { src: "/fotos/05_15_BODA_CIVIL_GUILHERME_JESSICA-92.JPEG", alt: "Jessica & Guilherme", width: 8192,  height: 5464 },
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
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        </div>
      ))}
    </div>
  );
}
