"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations";

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Fast, cinematic curtain preloader with masked letter reveal and 0-100 progress.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  const firstLetters = "DIKESH".split("");
  const lastLetters = "CHOURE".split("");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (prefersReducedMotion()) {
      setPercent(100);
      setDone(true);
      onComplete();
      return;
    }

    const counter = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete();
      },
    });

    tl.fromTo(
      ".preloader-char",
      { yPercent: 115, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.025,
        ease: "power4.out",
      },
      0.05
    )
      .to(
        counter,
        {
          value: 100,
          duration: 1.05,
          ease: "power2.inOut",
          onUpdate: () => {
            setPercent(Math.round(counter.value));
          },
        },
        0.1
      )
      .to(
        progressBarRef.current,
        {
          scaleX: 1,
          duration: 1.05,
          ease: "power2.inOut",
        },
        0.1
      )
      .to(
        ".preloader-meta",
        {
          opacity: 0,
          y: -12,
          duration: 0.25,
          ease: "power2.in",
        },
        1.15
      )
      .to(
        container,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.65,
          ease: "expo.inOut",
        },
        1.22
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#080808] px-4 py-6 sm:px-6 sm:py-8 md:px-12 md:py-10"
      aria-label="Loading portfolio"
    >
      {/* Top Bar */}
      <div className="preloader-meta flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs tracking-[0.16em] sm:tracking-[0.22em] text-[#A0A0A0] uppercase font-mono-tech">
        <span>PORTFOLIO // 2026–2027</span>
        <button
          type="button"
          onClick={() => {
            setDone(true);
            onComplete();
          }}
          className="text-[#A0A0A0] hover:text-[#C8FF00] transition-colors focus:outline-none"
        >
          SKIP INTRO →
        </button>
      </div>

      {/* Center Masked Name Reveal */}
      <div className="preloader-meta flex flex-col items-center justify-center text-center">
        <div className="overflow-hidden max-w-full">
          <div className="font-display text-[clamp(1.9rem,9.8vw,6rem)] font-extrabold tracking-tight text-[#F5F5F0] leading-none flex whitespace-nowrap gap-[0.04em]">
            {firstLetters.map((char, idx) => (
              <span key={`f-${idx}`} className="preloader-char inline-block">
                {char}
              </span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden mt-1 max-w-full">
          <div className="font-display text-[clamp(1.9rem,9.8vw,6rem)] font-extrabold tracking-tight text-[#C8FF00] leading-none flex whitespace-nowrap gap-[0.04em]">
            {lastLetters.map((char, idx) => (
              <span key={`l-${idx}`} className="preloader-char inline-block">
                {char}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-4 font-mono-tech text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.28em] uppercase text-[#A0A0A0]">
          FULL STACK DEVELOPER • CREATIVE WEB
        </p>
      </div>

      {/* Bottom Progress */}
      <div className="preloader-meta w-full">
        <div className="flex items-end justify-between mb-3">
          <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#A0A0A0]">
            INITIALIZING EXPERIENCE
          </span>
          <span className="font-display text-3xl sm:text-5xl font-bold tabular-nums text-[#F5F5F0]">
            {String(percent).padStart(3, "0")}
            <span className="text-[#C8FF00] text-lg sm:text-2xl ml-1">%</span>
          </span>
        </div>
        <div className="h-[2px] w-full bg-white/10 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-[#C8FF00]"
          />
        </div>
      </div>
    </div>
  );
}
