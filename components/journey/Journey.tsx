"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { BRAZIL, LABELS, LAND, MADRID, MAP_H, MAP_W, PIRACICABA, ROUTE, SPAIN } from "./mapData";

// The window onto the map: a 4:5 slice that follows the plane.
const VW = 560;
const VH = 700;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * Madrid to Piracicaba, told by scrolling: the section stays pinned while a
 * small plane flies the great circle across the Atlantic, the map following it
 * and the caption changing at each stage.
 */
export default function Journey() {
  const { t } = useLanguage();
  const section = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const done = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const el = section.current;
    const map = svg.current;
    const line = done.current;
    const icon = plane.current;
    if (!el || !map || !line || !icon) return;
    const len = line.getTotalLength();
    line.style.strokeDasharray = `${len}`;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const span = box.height - window.innerHeight;
      const scrolled = span > 0 ? clamp(-box.top / span, 0, 1) : 1;
      // A brief pause at each end, so the start and the arrival can be read.
      const p = clamp((scrolled - 0.04) / 0.9, 0, 1);
      const at = line.getPointAtLength(p * len);
      const ahead = line.getPointAtLength(Math.min(len, p * len + 2));
      const behind = line.getPointAtLength(Math.max(0, p * len - 2));
      const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;

      line.style.strokeDashoffset = `${len * (1 - p)}`;
      icon.setAttribute("transform", `translate(${at.x} ${at.y}) rotate(${angle}) scale(1.4)`);
      const cx = clamp(at.x, VW / 2, MAP_W - VW / 2);
      const cy = clamp(at.y, VH / 2, MAP_H - VH / 2);
      map.setAttribute("viewBox", `${cx - VW / 2} ${cy - VH / 2} ${VW} ${VH}`);
      // On arrival the caption clears and the map speaks for itself.
      setStage(p < 0.22 ? 0 : p < 0.92 ? 1 : 2);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const stages = [0, 1].map((i) => ({
    title: t(`journey.stages.${i}.title`),
    text: t(`journey.stages.${i}.text`),
  }));

  return (
    <section ref={section} className="journey relative h-[140svh] bg-white" aria-labelledby="journey-title">
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col items-center justify-center gap-5 px-6 py-6 text-center">
        <header>
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-brand-dark">{t("journey.eyebrow")}</p>
          <h2 id="journey-title" className="section-title mt-2">{t("journey.title")}</h2>
          <p className="mx-auto mt-2 max-w-md font-sans text-base font-light leading-relaxed text-ink-soft">{t("journey.intro")}</p>
        </header>

        <div className="journey-map">
          <svg ref={svg} viewBox={`${MAP_W - VW} 0 ${VW} ${VH}`} className="block h-full w-full" role="img" aria-label={t("journey.mapLabel")}>
            <path d={LAND} className="journey-land" />
            <path d={SPAIN} className="journey-home" />
            <path d={BRAZIL} className="journey-home" />

            <text x={LABELS.atlantic[0]} y={LABELS.atlantic[1]} className="journey-sea">
              {t("journey.labels.atlantic")}
            </text>
            <text x={LABELS.africa[0]} y={LABELS.africa[1]} className="journey-country">
              {t("journey.labels.africa")}
            </text>
            <text x={LABELS.spain[0]} y={LABELS.spain[1]} className="journey-country">
              {t("journey.labels.spain")}
            </text>
            <text x={LABELS.brazil[0]} y={LABELS.brazil[1]} className="journey-country">
              {t("journey.labels.brazil")}
            </text>

            <path d={ROUTE} className="journey-route-ahead" />
            <path ref={done} d={ROUTE} className="journey-route-done" />

            <circle cx={MADRID[0]} cy={MADRID[1]} r="4.5" className="journey-city" />
            <text x={MADRID[0] + 10} y={MADRID[1] + 16} className="journey-city-name">MADRID</text>
            <circle cx={PIRACICABA[0]} cy={PIRACICABA[1]} r="4.5" className="journey-city" />
            <text x={PIRACICABA[0] + 10} y={PIRACICABA[1] - 10} className="journey-city-name">PIRACICABA</text>
            <text x={PIRACICABA[0] + 10} y={PIRACICABA[1] + 6} className="journey-city-date">02 · 10 · 2027</text>

            {/* The plane, drawn pointing along +x; rotated to follow the route. */}
            <g ref={plane}>
              <path
                className="journey-plane"
                d="M14 0c0-1.6-1.4-2.4-3-2.4H4.5L-3.5-12h-3.2l3.8 9.6H-8l-2.6-3.4h-2.4l1.6 5.8-1.6 5.8h2.4L-8 2.4h5.1L-6.7 12h3.2l8-9.6H11c1.6 0 3-.8 3-2.4Z"
              />
            </g>
          </svg>
        </div>

        <div className="relative h-16 w-full max-w-md" aria-live="polite">
          {stages.map((s, i) => (
            <div key={i} className="journey-caption" data-on={stage === i || undefined} aria-hidden={stage !== i}>
              <p className="font-serif text-2xl text-ink">{s.title}</p>
              <p className="mt-1 font-sans text-sm font-light text-ink-soft">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
