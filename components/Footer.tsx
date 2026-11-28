"use client";

import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { MagneticButton } from "@/components/MagneticButton";

/**
 * Minimal premium editorial Footer with oversized wordmark, navigation,
 * social links, dynamic current year, and Lenis Back-to-Top action.
 */
export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-x-clip border-t border-white/12 bg-[#080808] pt-14 sm:pt-16 pb-8 sm:pb-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Top Navigation & Social Row */}
        <div className="grid grid-cols-1 gap-8 sm:gap-10 border-b border-white/10 pb-10 sm:pb-12 md:grid-cols-12">
          <div className="min-w-0 md:col-span-5">
            <p className="font-heading text-lg font-bold tracking-tight text-[#F5F5F0]">
              {portfolioData.brand.name}
            </p>
            <p className="mt-1 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#C8FF00]">
              {portfolioData.brand.role}
            </p>
            <p className="mt-4 max-w-sm text-sm text-[#A0A0A0]">
              Computer Science Engineering student crafting modern, responsive,
              and meaningful full-stack digital products from Bhopal, India.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#A0A0A0] mb-4">
              NAVIGATION
            </p>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {portfolioData.navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href, -30);
                  }}
                  className="text-[#A0A0A0] hover:text-[#C8FF00] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end">
            <div className="flex items-center gap-3">
              <a
                href={portfolioData.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                data-cursor="GITHUB"
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#111111] text-[#A0A0A0] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C8FF00] hover:text-[#C8FF00] hover:shadow-[0_0_20px_rgba(200,255,0,0.28)]"
              >
                <Github className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              </a>
              <a
                href={portfolioData.social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                data-cursor="LINKEDIN"
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#111111] text-[#A0A0A0] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C8FF00] hover:text-[#C8FF00] hover:shadow-[0_0_20px_rgba(200,255,0,0.28)]"
              >
                <Linkedin className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              </a>
              <a
                href={`mailto:${portfolioData.social.email}`}
                aria-label="Email"
                data-cursor="EMAIL"
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#111111] text-[#A0A0A0] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C8FF00] hover:text-[#C8FF00] hover:shadow-[0_0_20px_rgba(200,255,0,0.28)]"
              >
                <Mail className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              </a>
            </div>

            <MagneticButton
              onClick={() => scrollTo(0)}
              cursorLabel="TOP"
              className="mt-6 gap-2 rounded-full border border-white/15 bg-[#111111] px-5 py-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F5F5F0] hover:border-[#C8FF00] hover:text-[#C8FF00]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Oversized Wordmark */}
        <div className="py-8 sm:py-12 overflow-hidden">
          <div className="font-display text-[clamp(1.12rem,6vw,6.2rem)] font-extrabold uppercase tracking-tighter leading-[0.9] whitespace-nowrap text-[#F5F5F0]/95 select-none text-center">
            DIKESH <span className="text-[#C8FF00]">CHOURE</span>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 border-t border-white/10 pt-6 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#A0A0A0]">
          <span>&copy; {currentYear} DIKESH CHOURE. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED &amp; ENGINEERED WITH NEXT.JS &bull; GSAP &bull; THREE.JS</span>
        </div>
      </div>
    </footer>
  );
}
