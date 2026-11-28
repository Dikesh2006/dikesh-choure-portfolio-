"use client";

import React from "react";
import gsap from "gsap";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { useGsapScope } from "@/hooks/useGsap";

/**
 * Editorial Academic Monument ("EDUCATION.")
 */
export function Education() {
  const scopeRef = useGsapScope<HTMLElement>((_, reduced) => {
    if (reduced) return;

    gsap.fromTo(
      ".edu-reveal",
      { y: 36, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top 78%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      id="education"
      ref={scopeRef}
      className="relative overflow-x-clip border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="edu-reveal mb-10 sm:mb-12 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs text-[#C8FF00]">07 //</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#A0A0A0]">
              ACADEMIC BACKGROUND
            </span>
          </div>
          <span className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#A0A0A0]">
            BHOPAL, MP
          </span>
        </div>

        <h2 className="edu-reveal font-display text-[clamp(2.2rem,8.5vw,4.5rem)] font-extrabold uppercase tracking-tight text-[#F5F5F0] leading-none">
          EDUCATION<span className="text-[#C8FF00]">.</span>
        </h2>

        <div className="edu-reveal mt-10 sm:mt-12 rounded-2xl sm:rounded-3xl border border-white/12 bg-[#111111] p-5 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C8FF00]/30 bg-[#C8FF00]/10 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C8FF00]">
                <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                <span>UNDERGRADUATE DEGREE</span>
              </div>

              <h3 className="mt-6 font-display text-[clamp(1.65rem,6vw,3rem)] font-extrabold tracking-tight text-[#F5F5F0] leading-tight">
                {portfolioData.brand.degree}
              </h3>
              <p className="mt-2 font-heading text-lg sm:text-2xl font-semibold text-[#C8FF00]">
                {portfolioData.brand.branch}
              </p>

              <p className="mt-5 font-heading text-sm sm:text-lg text-[#F5F5F0]/90">
                {portfolioData.brand.college}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5 font-mono-tech text-xs text-[#A0A0A0]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C8FF00]" />
                  {portfolioData.brand.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 shrink-0 text-[#C8FF00]" />
                  Graduation Target: {portfolioData.brand.graduationYear}
                </span>
              </div>
            </div>

            {/* Oversized Animated Year */}
            <div className="min-w-0 lg:col-span-4 lg:text-right border-t border-white/10 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#A0A0A0]">
                CLASS OF
              </span>
              <div className="mt-1 font-display text-[clamp(3.25rem,14vw,6rem)] font-extrabold tracking-tighter text-[#F5F5F0]">
                20<span className="text-[#C8FF00]">27</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
