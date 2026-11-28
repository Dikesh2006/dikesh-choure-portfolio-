"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, FileText, X } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

export function MobileMenu({
  isOpen,
  onClose,
  activeSection,
}: MobileMenuProps) {
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = (href: string) => {
    onClose();
    setTimeout(() => {
      scrollTo(href, -40);
    }, 220);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[90] flex flex-col justify-between overflow-y-auto bg-[#080808]/98 backdrop-blur-2xl px-5 py-5 sm:px-8 sm:py-8 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
            <span className="truncate font-heading text-xs sm:text-sm font-bold tracking-[0.14em] text-[#F5F5F0]">
              {portfolioData.brand.wordmark}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#F5F5F0] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="my-auto flex flex-col gap-2 sm:gap-3 py-5">
            {portfolioData.navLinks.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.4 }}
                  onClick={() => handleLinkClick(item.href)}
                  className="group flex min-h-[48px] items-baseline justify-between border-b border-white/8 pb-2.5 sm:pb-3 text-left"
                >
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span className="font-mono-tech text-xs text-[#C8FF00]">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-display text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                        isActive
                          ? "text-[#C8FF00]"
                          : "text-[#F5F5F0] group-hover:text-[#C8FF00]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#A0A0A0] group-hover:text-[#C8FF00] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.button>
              );
            })}
          </nav>

          {/* Bottom Actions */}
          <div className="flex flex-col gap-4 border-t border-white/10 pt-5">
            <div className="flex items-center gap-3">
              <a
                href={portfolioData.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#111111] py-3 text-xs font-medium tracking-wider uppercase text-[#F5F5F0] hover:border-[#C8FF00] hover:text-[#C8FF00]"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={portfolioData.social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#111111] py-3 text-xs font-medium tracking-wider uppercase text-[#F5F5F0] hover:border-[#C8FF00] hover:text-[#C8FF00]"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleLinkClick("#resume")}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C8FF00] py-3.5 text-xs font-bold tracking-[0.15em] uppercase text-[#080808]"
            >
              <FileText className="h-4 w-4" />
              Resume & Credentials
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
