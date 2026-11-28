"use client";

import React from "react";
import gsap from "gsap";
import { Linkedin, ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { useGsapScope } from "@/hooks/useGsap";
import { MagneticButton } from "@/components/MagneticButton";

/**
 * LinkedIn Professional Network Section ("LET'S CONNECT AND GROW.")
 */
export function LinkedInSection() {
  const scopeRef = useGsapScope<HTMLElement>((_, reduced) => {
    if (reduced) return;

    gsap.fromTo(
      ".li-reveal",
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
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
      id="linkedin"
      ref={scopeRef}
      className="relative overflow-x-clip border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="li-reveal grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Copy */}
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="font-mono-tech text-xs text-[#C8FF00]">
                06 //
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#A0A0A0]">
                PROFESSIONAL NETWORK
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.2rem,8.5vw,4.5rem)] font-extrabold uppercase tracking-tight text-[#F5F5F0] leading-[0.92]">
              LET&apos;S CONNECT
              <br />
              <span className="text-[#C8FF00]">AND GROW.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
              Open to internships, collaborative software projects, developer
              conversations, and full-stack engineering opportunities as I work
              toward my 2027 graduation.
            </p>

            <div className="mt-8">
              <MagneticButton
                href={portfolioData.social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                cursorLabel="CONNECT"
                className="group min-h-[44px] w-full sm:w-auto gap-3 rounded-full bg-[#F5F5F0] px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#080808] hover:bg-[#C8FF00]"
              >
                <Linkedin className="h-4 w-4 shrink-0" />
                <span>Connect With Me</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>
          </div>

          {/* Right Interactive LinkedIn Card */}
          <div className="min-w-0 lg:col-span-6">
            <a
              href={portfolioData.social.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LINKEDIN"
              className="group relative block overflow-hidden rounded-2xl sm:rounded-3xl border border-white/12 bg-[#111111] p-5 sm:p-10 transition-all duration-500 hover:border-[#C8FF00]/50 hover:-translate-y-1"
            >
              {/* Ambient Corner Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#C8FF00]/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-50"
              />

              <div className="relative z-10 flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C8FF00]/30 bg-[#080808] text-[#C8FF00] transition-colors group-hover:bg-[#C8FF00] group-hover:text-[#080808]">
                    <Linkedin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#F5F5F0]">
                      {portfolioData.brand.name}
                    </h3>
                    <p className="font-mono-tech text-xs uppercase tracking-wider text-[#C8FF00]">
                      {portfolioData.brand.role}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-6 w-6 text-[#A0A0A0] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#C8FF00]" />
              </div>

              <div className="relative z-10 mt-6 space-y-4">
                <p className="text-sm sm:text-base text-[#F5F5F0]/90">
                  Computer Science Engineering Student &bull; Aspiring Full
                  Stack Developer (MERN, React, Next.js, Java)
                </p>

                <div className="flex flex-wrap gap-4 pt-2 text-xs text-[#A0A0A0]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#C8FF00]" />
                    {portfolioData.brand.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-[#C8FF00]" />
                    Open to Opportunities
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
