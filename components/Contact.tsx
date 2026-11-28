"use client";

import React, { useState } from "react";
import gsap from "gsap";
import {
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { useGsapScope } from "@/hooks/useGsap";
import { MagneticButton } from "@/components/MagneticButton";

/**
 * Emotional & visual finale ("LET'S BUILD SOMETHING GREAT.")
 */
export function Contact() {
  const [copied, setCopied] = useState(false);

  const scopeRef = useGsapScope<HTMLElement>((_, reduced) => {
    if (reduced) return;

    gsap.fromTo(
      ".contact-reveal",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top 75%",
          once: true,
        },
      }
    );
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      ref={scopeRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-36"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C8FF00]/8 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="contact-reveal mb-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs text-[#C8FF00]">11 //</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#A0A0A0]">
              GET IN TOUCH
            </span>
          </div>
          <span className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#C8FF00]">
            OPEN TO COLLABORATE
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <h2 className="contact-reveal font-display text-[clamp(2.45rem,11vw,6.2rem)] font-extrabold uppercase tracking-tight text-[#F5F5F0] leading-[0.9]">
              LET&apos;S BUILD
              <br />
              SOMETHING
              <br />
              <span className="text-[#C8FF00]">GREAT.</span>
            </h2>

            <p className="contact-reveal mt-6 sm:mt-8 max-w-xl text-sm sm:text-lg leading-relaxed text-[#A0A0A0]">
              I&apos;m always open to interesting opportunities, creative ideas,
              new projects, and conversations about technology.
            </p>
          </div>

          <div className="contact-reveal min-w-0 lg:col-span-4 flex flex-col gap-3.5 sm:gap-4">
            <MagneticButton
              href={`mailto:${portfolioData.social.email}`}
              cursorLabel="EMAIL"
              className="group w-full justify-between rounded-2xl bg-[#C8FF00] px-7 py-5 text-sm font-bold uppercase tracking-[0.14em] text-[#080808] transition-all duration-300 hover:bg-[#d8ff4d] hover:shadow-[0_0_28px_rgba(200,255,0,0.32)]"
            >
              <span className="flex items-center gap-3">
                <Mail className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                <span>Send an Email</span>
              </span>
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="group flex min-w-0 w-full items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#111111] px-5 sm:px-6 py-4 text-left transition-all duration-300 hover:border-[#C8FF00] hover:shadow-[0_0_22px_rgba(200,255,0,0.16)]"
            >
              <div className="min-w-0">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A0A0A0]">
                  DIRECT EMAIL
                </div>
                <div className="mt-0.5 font-mono-tech text-xs sm:text-sm text-[#F5F5F0] break-all">
                  {portfolioData.social.email}
                </div>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-[#C8FF00] transition-transform duration-300 group-hover:scale-110">
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </span>
            </button>

            <div className="grid grid-cols-1 min-[370px]:grid-cols-2 gap-3">
              <MagneticButton
                href={portfolioData.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                cursorLabel="GITHUB"
                className="group justify-between rounded-2xl border border-white/12 bg-[#111111] px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#F5F5F0] transition-all duration-300 hover:border-[#C8FF00] hover:text-[#C8FF00] hover:shadow-[0_0_22px_rgba(200,255,0,0.2)]"
              >
                <span className="flex items-center gap-2">
                  <Github className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  GitHub
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={portfolioData.social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                cursorLabel="LINKEDIN"
                className="group justify-between rounded-2xl border border-white/12 bg-[#111111] px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#F5F5F0] transition-all duration-300 hover:border-[#C8FF00] hover:text-[#C8FF00] hover:shadow-[0_0_22px_rgba(200,255,0,0.2)]"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
