"use client";

import { useLayoutEffect, useRef } from "react";
import CoupleNames from "../CoupleNames";

/**
 * The way into the site after "Ver mais detalhes": a gatefold cover in cotton
 * paper, names pressed into it and a window onto the watercolour of the venue,
 * framed by the monogram's own double oval. The doors swing open, the frame
 * stays, the J and G appear inside it, and the monogram glides to its place on
 * the site's cover (CoverSection) as the rest of the cover appears. Timings in
 * invite.css, under "Gatefold".
 *
 * Each door holds a full-width copy of the cover, shifted so the two halves
 * line up; the doors clip it, so the names split down the seam.
 */
export default function GateReveal({ date }: { date: string }) {
  const mono = useRef<HTMLDivElement>(null);

  // Where the monogram has to land: the one on the site's cover, which is
  // already laid out under this overlay.
  useLayoutEffect(() => {
    const el = mono.current;
    const target = document.querySelector(".cover-mono");
    if (!el || !target) return;
    const from = el.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    if (!from.width || !to.width) return;
    el.style.setProperty("--mx", `${to.left + to.width / 2 - (from.left + from.width / 2)}px`);
    el.style.setProperty("--my", `${to.top + to.height / 2 - (from.top + from.height / 2)}px`);
    el.style.setProperty("--ms", `${to.width / from.width}`);
  }, []);

  const sheet = (
    <div className="gate-sheet">
      <div className="gate-face">
        <CoupleNames className="gate-names" />
        <p className="gate-date">{date}</p>
      </div>
      <span className="gate-hole" />
    </div>
  );

  return (
    <div className="gate" aria-hidden="true">
      <div className="gate-art" />
      <div className="gate-door gate-l">{sheet}</div>
      <div className="gate-door gate-r">{sheet}</div>
      <div ref={mono} className="gate-mono">
        <span className="gate-mono-fill" />
        <span className="gate-mono-jg" />
        <span className="gate-mono-frame" />
      </div>
    </div>
  );
}
