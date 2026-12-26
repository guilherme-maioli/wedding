"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

// Web copies (2000 px) of the originals in public/fotos. Alt text: photos.alt in lib/i18n.
const photos = [
  { id: "5", width: 1334, height: 2000 },
  { id: "10", width: 2000, height: 1334 },
  { id: "32", width: 2000, height: 1334 },
  { id: "52", width: 2000, height: 1334 },
  { id: "60", width: 1334, height: 2000 },
  { id: "65", width: 1334, height: 2000 },
  { id: "66", width: 1334, height: 2000 },
  { id: "70", width: 1334, height: 2000 },
  { id: "81", width: 1334, height: 2000 },
  { id: "83", width: 2000, height: 1334 },
  { id: "84", width: 1334, height: 2000 },
  { id: "88", width: 1334, height: 2000 },
  { id: "90", width: 1334, height: 2000 },
  { id: "92", width: 2000, height: 1334 },
];

const src = (id: string) => `/fotos/web/${id}.jpg`;

export default function PhotoGallery() {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const photo = current === null ? null : photos[current];

  function open(i: number) {
    setCurrent(i);
    dialog.current?.showModal();
  }

  function step(by: number) {
    setCurrent((i) => (i === null ? i : (i + by + photos.length) % photos.length));
  }

  const control = "grid h-12 w-12 place-items-center bg-ivory text-ink hover:text-brick";

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 md:gap-4">
        {photos.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => open(i)}
            aria-label={`${t("photos.open")}: ${t(`photos.alt.${p.id}`)}`}
            className="mb-3 block w-full cursor-zoom-in break-inside-avoid bg-limestone md:mb-4"
          >
            <Image
              src={src(p.id)}
              alt=""
              width={p.width}
              height={p.height}
              priority={i < 2}
              className="h-auto w-full"
              sizes="(max-width: 768px) 50vw, 340px"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label={t("photos.title")}
        onClose={() => setCurrent(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#2a2c24] p-0"
      >
        {photo && (
          <>
            <Image
              key={photo.id}
              src={src(photo.id)}
              alt={t(`photos.alt.${photo.id}`)}
              fill
              sizes="100vw"
              className="pointer-events-none object-contain"
            />
            <button type="button" onClick={() => dialog.current?.close()} aria-label={t("photos.close")} className={`${control} absolute right-4 top-4`}>
              <X size={22} />
            </button>
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
              <button type="button" onClick={() => step(-1)} aria-label={t("photos.prev")} className={control}>
                <ChevronLeft size={24} />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={t("photos.next")} className={control}>
                <ChevronRight size={24} />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
