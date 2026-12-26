"use client";

import { useEffect, useState } from "react";

interface CountdownLabels {
  days: string;
  hours: string;
  min: string;
  sec: string;
}

interface Props {
  targetDate: Date;
  labels: CountdownLabels;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(target: Date): TimeLeft {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown({ targetDate, labels }: Props) {
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(calcTimeLeft(targetDate));
    const id = setInterval(() => setTime(calcTimeLeft(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units = [
    { label: labels.days, value: time?.days },
    { label: labels.hours, value: time?.hours },
    { label: labels.min, value: time?.minutes },
    { label: labels.sec, value: time?.seconds },
  ];

  return (
    <div className="flex gap-6 md:gap-8">
      {units.map(({ label, value }) => (
        <div key={label} className="flex flex-col items-center">
          <span className="font-sans text-3xl font-light lining-nums tabular-nums text-ink w-14 text-center">
            {value === undefined ? "–" : String(value).padStart(2, "0")}
          </span>
          <span className="font-sans text-sm text-ink-soft mt-1">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
