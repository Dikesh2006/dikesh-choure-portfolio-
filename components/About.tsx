"use client";

import React from "react";
import gsap from "gsap";
import { MapPin, GraduationCap, Code2, Sparkles } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { useGsapScope } from "@/hooks/useGsap";

/**
 * Editorial "About Me" section featuring an interactive architectural identity schematic
 * (instead of an unrelated stock photo) and scroll-triggered typography reveals.
 */
export function About() {
  const scopeRef = useGsapScope<HTMLElement>((_, reduced) => {
    if (reduced) return;

    gsap.fromTo(
      ".about-reveal",
      { y: 36, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top 75%",
          once: true,
        },
      }
    );

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.to(".about-parallax", {
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  }, []);

  return (
    <section
      id="about"
      ref={scopeRef}
      className="relative overflow-x-clip border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Eyebrow */}
        <div className="about-reveal mb-10 sm:mb-12 flex flex-wrap items-center justify-between gap-2 sm:gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs text-[#C8FF00]">01 //</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#A0A0A0]">
              IDENTITY &amp; STORY
            </span>
          </div>
          <span className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#A0A0A0]">
            {portfolioData.brand.coordinates}
          </span>
        </div>

        {/* Heading */}
        <h2 className="about-reveal font-display text-[clamp(2.2rem,8.5vw,4.5rem)] font-extrabold uppercase tracking-tight text-[#F5F5F0] leading-[0.95]">
          A LITTLE <span className="text-[#C8FF00]">ABOUT ME.</span>
        </h2>

        {/* Editorial Split */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Creative Identity Schematic Visual */}
          <div className="about-reveal min-w-0 lg:col-span-5">
            <div className="about-parallax group relative overflow-hidden rounded-2xl border border-white/12 bg-[#111111] p-5 sm:p-8">
              {/* Decorative Blueprint Corner */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
                <span>DEV_PROFILE // DC-2027</span>
                <span className="inline-flex items-center gap-1.5 text-[#C8FF00]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF00]" />
                  ACTIVE
                </span>
              </div>

              {/* Architectural Monogram Illustration */}
              <div className="relative my-8 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#080808]">
                <svg
                  viewBox="0 0 400 300"
                  className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  aria-label="Architectural geometric illustration representing Dikesh Choure"
                >
                  <defs>
                    <pattern
                      id="aboutGrid"
                      width="24"
                      height="24"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="1"
                      />
                    </pattern>
                    <radialGradient id="limeGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#C8FF00" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#C8FF00" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="400" height="300" fill="url(#aboutGrid)" />
                  <circle cx="200" cy="150" r="120" fill="url(#limeGlow)" />
                  <circle
                    cx="200"
                    cy="150"
                    r="92"
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="200"
                    cy="150"
                    r="64"
                    fill="none"
                    stroke="#C8FF00"
                    strokeOpacity="0.5"
                    strokeWidth="1.2"
                  />
                  {/* Monogram DC */}
                  <text
                    x="200"
                    y="170"
                    textAnchor="middle"
                    fill="#F5F5F0"
                    fontSize="66"
                    fontWeight="800"
                    letterSpacing="-3"
                    style={{ fontFamily: "var(--font-syne), sans-serif" }}
                  >
                    DC
                  </text>
                  <text
                    x="200"
                    y="272"
                    textAnchor="middle"
                    fill="#A0A0A0"
                    fontSize="10"
                    letterSpacing="4"
                    style={{ fontFamily: "var(--font-mono), monospace" }}
                  >
                    BHOPAL • INDIA • CSE 2027
                  </text>
                </svg>
              </div>

              {/* Spec Meta List */}
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/8 pb-2.5">
                  <span className="flex items-center gap-2 text-[#A0A0A0]">
                    <Code2 className="h-4 w-4 shrink-0 text-[#C8FF00]" />
                    Identity
                  </span>
                  <span className="font-medium text-[#F5F5F0]">
                    Aspiring Full Stack Developer
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/8 pb-2.5">
                  <span className="flex items-center gap-2 text-[#A0A0A0]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#C8FF00]" />
                    Location
                  </span>
                  <span className="font-medium text-[#F5F5F0]">
                    {portfolioData.brand.location}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/8 pb-2.5">
                  <span className="flex items-center gap-2 text-[#A0A0A0]">
                    <GraduationCap className="h-4 w-4 shrink-0 text-[#C8FF00]" />
                    Graduation Target
                  </span>
                  <span className="font-mono-tech font-semibold text-[#C8FF00]">
                    {portfolioData.brand.graduationYear}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-1">
                  <span className="flex items-center gap-2 text-[#A0A0A0]">
                    <Sparkles className="h-4 w-4 shrink-0 text-[#C8FF00]" />
                    Primary Focus
                  </span>
                  <span className="font-medium text-[#F5F5F0]">
                    MERN Stack &amp; Java DSA
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy & Interests */}
          <div className="min-w-0 lg:col-span-7 flex flex-col justify-between gap-8 sm:gap-10">
            <div className="space-y-6">
              {portfolioData.about.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`about-reveal leading-relaxed ${
                    idx === 0
                      ? "font-heading text-xl sm:text-2xl lg:text-[1.75rem] font-medium text-[#F5F5F0] leading-snug"
                      : "text-base sm:text-lg text-[#A0A0A0]"
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Goal Highlight Strip */}
            <div className="about-reveal rounded-2xl border border-[#C8FF00]/25 bg-[#111111] p-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C8FF00] mb-2">
                PRIMARY GOAL
              </p>
              <p className="font-heading text-lg sm:text-xl font-medium text-[#F5F5F0]">
                {portfolioData.brand.primaryGoal}
              </p>
            </div>

            {/* Interests Cloud */}
            <div className="about-reveal">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#A0A0A0] mb-4">
                CORE INTERESTS &amp; EXPLORATIONS
              </p>
              <div className="flex flex-wrap gap-2.5">
                {portfolioData.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-white/12 bg-[#111111] px-4 py-2 text-xs sm:text-sm text-[#F5F5F0] transition-all duration-300 hover:border-[#C8FF00] hover:text-[#C8FF00]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
