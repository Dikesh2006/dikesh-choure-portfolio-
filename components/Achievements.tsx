"use client";

import React from "react";
import gsap from "gsap";
import { Award, Compass, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { useGsapScope } from "@/hooks/useGsap";

/**
 * Data-driven Achievements & Activities ("MILESTONES & ACTIVITIES.")
 * Shows verified items when added in `portfolio-data.ts`, or an honest,
 * forward-looking editorial statement when none are configured yet.
 */
export function Achievements() {
  const scopeRef = useGsapScope<HTMLElement>((_, reduced) => {
    if (reduced) return;

    gsap.fromTo(
      ".ach-reveal",
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );
  }, []);

  const hasAchievements = portfolioData.achievements.length > 0;

  return (
    <section
      id="achievements"
      ref={scopeRef}
      className="relative overflow-x-clip border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="ach-reveal mb-10 sm:mb-12 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs text-[#C8FF00]">08 //</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#A0A0A0]">
              HACKATHONS &bull; EVENTS &bull; GROWTH
            </span>
          </div>
          <span className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#A0A0A0]">
            MILESTONES
          </span>
        </div>

        <h2 className="ach-reveal font-display text-[clamp(2.2rem,8.5vw,4.5rem)] font-extrabold uppercase tracking-tight text-[#F5F5F0] leading-[0.92]">
          MILESTONES &amp;
          <br />
          <span className="text-[#C8FF00]">ACTIVITIES.</span>
        </h2>

        {hasAchievements ? (
          <div className="ach-reveal mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolioData.achievements.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl border border-white/12 bg-[#111111] p-7 transition-colors hover:border-[#C8FF00]/45"
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-widest">
                  <span className="text-[#C8FF00]">{item.category}</span>
                  <span className="text-[#A0A0A0]">{item.date}</span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-[#F5F5F0]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono-tech text-xs text-[#A0A0A0]">
                  {item.organization}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
                  {item.description}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-wider text-[#C8FF00] hover:underline"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="ach-reveal mt-10 sm:mt-14 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7 rounded-2xl sm:rounded-3xl border border-white/12 bg-[#111111] p-6 sm:p-10 flex flex-col justify-between">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#C8FF00]">
                <Compass className="h-4 w-4 shrink-0" />
                <span>IN MOTION</span>
              </div>
              <blockquote className="my-6 sm:my-8 font-display text-[clamp(1.5rem,5.5vw,2.25rem)] font-bold tracking-tight text-[#F5F5F0] leading-tight">
                &ldquo;{portfolioData.achievementFallback.statement}&rdquo;
              </blockquote>
              <p className="text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
                {portfolioData.achievementFallback.subtext}
              </p>
            </div>

            <div className="min-w-0 lg:col-span-5 rounded-2xl sm:rounded-3xl border border-white/12 bg-[#111111] p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#A0A0A0]">
                <Award className="h-4 w-4 text-[#C8FF00]" />
                <span>ACTIVE TRACKS</span>
              </div>
              <ul className="mt-6 space-y-3">
                {portfolioData.achievementFallback.upcomingSlots.map(
                  (slot, i) => (
                    <li
                      key={slot}
                      className="flex items-center justify-between border-b border-white/8 pb-3 text-sm text-[#F5F5F0]"
                    >
                      <span>{slot}</span>
                      <span className="font-mono-tech text-[11px] text-[#C8FF00]">
                        0{i + 1}
                      </span>
                    </li>
                  )
                )}
              </ul>
              <p className="mt-6 font-mono-tech text-[11px] text-[#A0A0A0]">
                Verified hackathons, SIH entries &amp; certificates can be added
                anytime in lib/portfolio-data.ts.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
