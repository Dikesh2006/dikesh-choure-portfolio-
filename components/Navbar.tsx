"use client";

import React, { useEffect, useState } from "react";
import { Github, Linkedin, FileText, Menu } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { MagneticButton } from "@/components/MagneticButton";
import { MobileMenu } from "@/components/MobileMenu";

/**
 * Fixed editorial navigation bar with scroll blur, hide/reveal on scroll,
 * active section highlighting, and responsive mobile drawer.
 */
export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      if (currentY > 240 && currentY > lastScrollY && !mobileOpen) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const ids = portfolioData.navLinks.map((l) => l.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-38% 0px -45% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled
            ? "border-b border-white/10 bg-[#080808]/80 backdrop-blur-xl py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#home", 0);
            }}
            className="group flex min-w-0 items-center gap-2 sm:gap-2.5 focus:outline-none"
            data-cursor="HOME"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#C8FF00] transition-transform duration-300 group-hover:scale-125" />
            <span className="truncate font-heading text-xs sm:text-sm font-bold tracking-[0.12em] sm:tracking-[0.18em] text-[#F5F5F0]">
              {portfolioData.brand.wordmark}
            </span>
          </a>

          {/* Center Nav Links (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-[#111111]/70 px-2 py-1.5 backdrop-blur-md"
          >
            {portfolioData.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href, -30);
                  }}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.08em] uppercase transition-all duration-300 ${
                    isActive
                      ? "bg-[#C8FF00] text-[#080808] font-bold"
                      : "text-[#A0A0A0] hover:text-[#F5F5F0]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Socials + Resume CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <MagneticButton
              href={portfolioData.social.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel="GitHub Profile"
              cursorLabel="GITHUB"
              className="h-9 w-9 rounded-full border border-white/12 bg-[#111111]/80 text-[#A0A0A0] hover:border-[#C8FF00] hover:text-[#C8FF00]"
            >
              <Github className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              href={portfolioData.social.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel="LinkedIn Profile"
              cursorLabel="LINKEDIN"
              className="h-9 w-9 rounded-full border border-white/12 bg-[#111111]/80 text-[#A0A0A0] hover:border-[#C8FF00] hover:text-[#C8FF00]"
            >
              <Linkedin className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollTo("#resume", -40)}
              cursorLabel="CV"
              className="ml-1 gap-2 rounded-full border border-[#C8FF00]/40 bg-[#C8FF00]/10 px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#080808]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </MagneticButton>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex lg:hidden items-center gap-2 rounded-full border border-white/15 bg-[#111111]/90 px-3.5 py-2 text-xs font-medium tracking-widest uppercase text-[#F5F5F0] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
          >
            <span className="hidden sm:inline">Menu</span>
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
