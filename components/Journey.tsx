"use client";

import React from "react";
import gsap from "gsap";
import { portfolioData } from "@/lib/portfolio-data";
import { useGsapScope } from "@/hooks/useGsap";

/**
 * Storytelling timeline ("THE JOURNEY SO FAR.") driven by GSAP ScrollTrigger
 * with an animated progress spine and oversized editorial year numerals.
 */
export function Journey() {
  const scopeRef = useGsapScope<HTMLElement>((_, reduced) => {
    if (reduced) return;

    gsap.fromTo(
      ".journey-line-fill",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".journey-track",
          start: "top 70%",
          end: "bottom 75%",
          scrub: true,
        },
      }
    );

    gsap.utils.toArray<HTMLElement>(".journey-milestone").forEach((item) => {
      gsap.fromTo(
        item,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 82%",
            once: true,
          },
        }
      );
    });
  }, []);

  return (
    <section
      id="journey"
      ref={scopeRef}
      className="relative overflow-x-clip border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Eyebrow */}
        <div className="mb-10 sm:mb-12 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs text-[#C8FF00]">02 //</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#A0A0A0]">
              DEVELOPER TIMELINE (2023 — 2027)
            </span>
          </div>
          <span className="hidden sm:inline font-mono-tech text-xs uppercase tracking-[0.2em] text-[#A0A0A0]">
            CONTINUOUS EVOLUTION
          </span>
        </div>

        <h2 className="font-display text-[clamp(2.2rem,8.5vw,4.5rem)] font-extrabold uppercase tracking-tight text-[#F5F5F0] leading-[0.92]">
          THE JOURNEY
          <br />
          <span className="text-[#C8FF00]">SO FAR.</span>
        </h2>

        {/* Vertical Editorial Timeline */}
        <div className="journey-track relative mt-12 sm:mt-16 pl-7 sm:pl-12">
          {/* Background spine */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-white/10"
          />
          {/* Animated lime progress spine */}
          <div
            aria-hidden="true"
            className="journey-line-fill absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] origin-top bg-[#C8FF00]"
          />

          <div className="space-y-10 sm:space-y-16">
            {portfolioData.journey.map((step, index) => {
              const isFuture = step.year === "2027";
              return (
                <article
                  key={step.year}
                  className="journey-milestone group relative grid grid-cols-1 gap-5 sm:gap-6 border-b border-white/10 pb-10 sm:pb-12 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:items-center"
                >
                  {/* Node indicator centered on spine */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[27px] sm:-left-[43px] top-3 flex h-4 w-4 items-center justify-center rounded-full border ${
                      isFuture
                        ? "border-[#C8FF00] bg-[#C8FF00] shadow-[0_0_20px_rgba(200,255,0,0.6)]"
                        : "border-[#C8FF00] bg-[#080808] group-hover:bg-[#C8FF00]"
                    } transition-colors duration-300`}
                  />

                  {/* Year Typography */}
                  <div className="min-w-0 lg:col-span-4">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#C8FF00]">
                      {step.phase}
                    </span>
                    <div className="mt-1 font-display text-[clamp(2.75rem,11vw,4.5rem)] font-extrabold tracking-tighter text-[#F5F5F0] transition-colors duration-300 group-hover:text-[#C8FF00]">
                      {step.year}
                    </div>
                  </div>

                  {/* Narrative */}
                  <div className="min-w-0 lg:col-span-8">
                    <div className="rounded-2xl border border-white/10 bg-[#111111]/80 p-5 sm:p-8 transition-all duration-300 group-hover:border-[#C8FF00]/40 group-hover:bg-[#111111]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#F5F5F0]">
                          {step.title}
                        </h3>
                        <span className="font-mono-tech text-xs text-[#A0A0A0]">
                          0{index + 1} / 0{portfolioData.journey.length}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
                        {step.description}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-[#080808] px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#F5F5F0]/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
