"use client";

import React, { useState } from "react";
import gsap from "gsap";
import { portfolioData } from "@/lib/portfolio-data";
import { useGsapScope } from "@/hooks/useGsap";

/**
 * Currently Learning ("ALWAYS IN PROGRESS.")
 * Kinetic interactive list with moving lime indicator — zero invented percentages.
 */
export function Learning() {
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  const scopeRef = useGsapScope<HTMLElement>((_, reduced) => {
    if (reduced) return;

    gsap.fromTo(
      ".learn-row",
      { x: -24, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.06,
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
      id="learning"
      ref={scopeRef}
      className="relative overflow-x-clip border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="mb-10 sm:mb-12 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs text-[#C8FF00]">09 //</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#A0A0A0]">
              CURRENTLY LEARNING
            </span>
          </div>
          <span className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#A0A0A0]">
            CONTINUOUS GROWTH
          </span>
        </div>

        <h2 className="font-display text-[clamp(2.2rem,8.5vw,4.5rem)] font-extrabold uppercase tracking-tight text-[#F5F5F0] leading-[0.92]">
          ALWAYS IN
          <br />
          <span className="text-[#C8FF00]">PROGRESS.</span>
        </h2>

        <div className="mt-10 sm:mt-14 border-t border-white/12">
          {portfolioData.learningTopics.map((topic, index) => {
            const active = hoveredIndex === index;
            return (
              <div
                key={topic.title}
                onMouseEnter={() => setHoveredIndex(index)}
                onClick={() => setHoveredIndex(index)}
                data-cursor="FOCUS"
                className={`learn-row group relative grid grid-cols-1 gap-2.5 sm:gap-3 border-b border-white/12 py-5 sm:py-7 transition-colors duration-300 md:grid-cols-12 md:items-center ${
                  active ? "bg-[#111111]/90 px-3 sm:px-6" : "px-2 sm:px-4"
                }`}
              >
                <div className="min-w-0 md:col-span-5 flex items-center gap-3 sm:gap-4">
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-300 ${
                      active
                        ? "scale-125 bg-[#C8FF00] shadow-[0_0_12px_#C8FF00]"
                        : "bg-white/20"
                    }`}
                  />
                  <span className="font-mono-tech text-xs text-[#A0A0A0]">
                    0{index + 1}
                  </span>
                  <h3
                    className={`font-display text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight transition-colors duration-300 ${
                      active ? "text-[#C8FF00]" : "text-[#F5F5F0]"
                    }`}
                  >
                    {topic.title}
                  </h3>
                </div>

                <div className="min-w-0 md:col-span-3 font-mono-tech text-[11px] sm:text-xs uppercase tracking-wider text-[#F5F5F0]/80">
                  {topic.focus}
                </div>

                <div className="min-w-0 md:col-span-4 text-sm text-[#A0A0A0]">
                  {topic.context}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
