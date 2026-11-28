"use client";

import React from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ArrowDownRight, ArrowRight, Github, Linkedin, MapPin } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { useGsapScope } from "@/hooks/useGsap";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { MagneticButton } from "@/components/MagneticButton";

const HeroScene = dynamic(
  () => import("@/components/HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

interface HeroProps {
  ready: boolean;
}

/**
 * Full-screen immersive editorial Hero with WebGL shader scene,
 * kinetic staggered letter reveal, and clear developer identity.
 */
export function Hero({ ready }: HeroProps) {
  const { scrollTo } = useSmoothScroll();

  const scopeRef = useGsapScope<HTMLElement>(
    (_, reduced) => {
      if (!ready) return;

      if (reduced) {
        gsap.set(".hero-reveal, .hero-char", { opacity: 1, y: 0, yPercent: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(
        ".hero-badge",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65 },
        0.05
      )
        .fromTo(
          ".hero-char",
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.025 },
          0.12
        )
        .fromTo(
          ".hero-reveal",
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 },
          0.35
        );
    },
    [ready]
  );

  const firstChars = portfolioData.hero.headlineFirst.split("");
  const lastChars = portfolioData.hero.headlineLast.split("");

  return (
    <section
      id="home"
      ref={scopeRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden editorial-grid-bg pt-24 pb-8 sm:pt-32 sm:pb-12"
    >
      {/* Interactive 3D GLSL Core */}
      <HeroScene />

      {/* Radial vignette so typography always stays crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_28%_45%,rgba(8,8,8,0.12)_0%,rgba(8,8,8,0.82)_72%,#080808_100%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 sm:px-8 lg:px-12">
        {/* Top Meta Strip */}
        <div className="hero-badge flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 border-b border-white/10 pb-4 sm:pb-5">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/12 bg-[#111111]/85 px-3 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF00] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8FF00]" />
            </span>
            <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#F5F5F0]">
              {portfolioData.brand.availability}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[#A0A0A0]">
            <span className="rounded-full border border-[#C8FF00]/30 bg-[#C8FF00]/8 px-3 py-1 text-[#C8FF00]">
              {portfolioData.brand.stackLabel}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#C8FF00]" />
              {portfolioData.brand.location}
            </span>
          </div>
        </div>

        {/* Center Editorial Headline */}
        <div className="my-auto py-8 sm:py-14">
          <p className="hero-reveal mb-2.5 sm:mb-3 font-mono-tech text-xs sm:text-sm tracking-[0.22em] sm:tracking-[0.3em] uppercase text-[#A0A0A0]">
            {portfolioData.hero.headlineTop}
          </p>

          <h1 className="font-display text-[clamp(1.18rem,5.7vw,3.85rem)] lg:text-[clamp(5.2rem,9vw,8.2rem)] font-extrabold uppercase leading-[0.98] lg:leading-[0.88] tracking-[-0.04em] text-[#F5F5F0] whitespace-nowrap lg:whitespace-normal">
            <span className="inline-block whitespace-nowrap overflow-hidden align-bottom lg:block">
              {firstChars.map((ch, idx) => (
                <span key={`hf-${idx}`} className="hero-char inline-block">
                  {ch}
                </span>
              ))}
            </span>
            <span className="inline-block lg:hidden" aria-hidden="true">
              &nbsp;
            </span>
            <span className="inline-block whitespace-nowrap overflow-hidden align-bottom text-[#C8FF00] lg:block">
              {lastChars.map((ch, idx) => (
                <span key={`hl-${idx}`} className="hero-char inline-block">
                  {ch}
                </span>
              ))}
            </span>
          </h1>

          {/* Supporting Role + Narrative */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
            <div className="hero-reveal min-w-0 lg:col-span-6">
              <p className="font-heading text-base sm:text-2xl font-semibold tracking-tight text-[#F5F5F0]">
                {portfolioData.hero.supportingLine1}
              </p>
              <p className="font-heading text-base sm:text-2xl font-medium tracking-tight text-[#A0A0A0]">
                {portfolioData.hero.supportingLine2}
              </p>
            </div>

            <div className="hero-reveal min-w-0 lg:col-span-6 lg:max-w-xl lg:justify-self-end">
              <p className="text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
                {portfolioData.hero.description}
              </p>

              {/* Action Row */}
              <div className="mt-6 flex flex-col min-[400px]:flex-row flex-wrap items-stretch min-[400px]:items-center gap-3 sm:gap-3.5">
                <MagneticButton
                  onClick={() => scrollTo("#projects", -20)}
                  cursorLabel="VIEW"
                  className="group min-h-[44px] w-full min-[400px]:w-auto gap-2.5 rounded-full bg-[#C8FF00] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[#080808] hover:bg-[#d8ff4d]"
                >
                  <span>View My Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollTo("#contact", -20)}
                  cursorLabel="TALK"
                  className="min-h-[44px] w-full min-[400px]:w-auto gap-2 rounded-full border border-white/20 bg-[#111111]/85 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#F5F5F0] backdrop-blur-md hover:border-[#C8FF00] hover:text-[#C8FF00]"
                >
                  <span>Contact Me</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Identity & Scroll Cue */}
        <div className="hero-reveal flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={portfolioData.social.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#111111]/80 px-3.5 py-1.5 text-xs font-medium text-[#A0A0A0] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={portfolioData.social.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#111111]/80 px-3.5 py-1.5 text-xs font-medium text-[#A0A0A0] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <span className="hidden md:inline-block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A0A0A0] ml-2">
              CSE &apos;27 • {portfolioData.brand.college}
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollTo("#about", -30)}
            className="group inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#A0A0A0] hover:text-[#C8FF00] transition-colors"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDownRight className="h-4 w-4 text-[#C8FF00] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
