"use client";

import { useEffect, useState } from "react";

interface Props {
  targetDate: Date;
}

interface TimeLeft {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
}

function calcTimeLeft(target: Date): TimeLeft {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return { dias: 0, horas: 0, minutos: 0, segundos: 0 };
  return {
    dias: Math.floor(diff / (1000 * 60 * 60 * 24)),
    horas: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutos: Math.floor((diff / (1000 * 60)) % 60),
    segundos: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown({ targetDate }: Props) {
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(calcTimeLeft(targetDate));
    const id = setInterval(() => setTime(calcTimeLeft(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  if (!time) return null;

  const units = [
    { label: "Dias", value: time.dias },
    { label: "Horas", value: time.horas },
    { label: "Min", value: time.minutos },
    { label: "Seg", value: time.segundos },
  ];

  return (
    <div className="flex gap-6 md:gap-8">
      {units.map(({ label, value }) => (
        <div key={label} className="flex flex-col items-center">
          <span className="font-serif text-3xl md:text-4xl text-stone-700 tabular-nums w-14 text-center">
            {String(value).padStart(2, "0")}
          </span>
          <span className="font-sans text-[10px] tracking-widest uppercase text-stone-400 mt-1">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
