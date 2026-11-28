"use client";

import React, { useEffect, useState } from "react";
import gsap from "gsap";
import { Download, Eye, FileText, Info } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { useGsapScope } from "@/hooks/useGsap";
import { MagneticButton } from "@/components/MagneticButton";

/**
 * Resume Section ("A CLOSER LOOK AT MY JOURNEY.")
 * Checks for `/resume/Dikesh-Choure-Resume.pdf` and renders either active
 * View/Download buttons or a graceful, clear configuration fallback.
 */
export function ResumeSection() {
  const [resumeAvailable, setResumeAvailable] = useState<boolean | null>(null);
  const [showNotice, setShowNotice] = useState(false);

  const scopeRef = useGsapScope<HTMLElement>((_, reduced) => {
    if (reduced) return;

    gsap.fromTo(
      ".resume-reveal",
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/resume-status")
      .then((res) => (res.ok ? res.json() : { available: false }))
      .then((data: { available?: boolean }) => {
        if (active) setResumeAvailable(Boolean(data.available));
      })
      .catch(() => {
        if (active) setResumeAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleUnavailableClick = (e: React.MouseEvent) => {
    if (!resumeAvailable) {
      e.preventDefault();
      setShowNotice(true);
    }
  };

  return (
    <section
      id="resume"
      ref={scopeRef}
      className="relative overflow-x-clip border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="resume-reveal rounded-2xl sm:rounded-3xl border border-white/12 bg-[#111111] p-5 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="font-mono-tech text-xs text-[#C8FF00]">
                  10 //
                </span>
                <span className="font-mono-tech text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#A0A0A0]">
                  CURRICULUM VITAE
                </span>
              </div>

              <h2 className="font-display text-[clamp(2rem,8vw,3.75rem)] font-extrabold uppercase tracking-tight text-[#F5F5F0] leading-[0.95]">
                A CLOSER LOOK
                <br />
                <span className="text-[#C8FF00]">AT MY JOURNEY.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
                Access my resume for a structured overview of my Computer
                Science Engineering coursework, technical skills, and full-stack
                projects.
              </p>

              <div className="mt-8 flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3 sm:gap-4">
                <MagneticButton
                  href={portfolioData.resume.filePath}
                  download={portfolioData.resume.fileName}
                  onClick={handleUnavailableClick}
                  cursorLabel="PDF"
                  className="min-h-[44px] w-full min-[420px]:w-auto gap-2.5 rounded-full bg-[#C8FF00] px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#080808] hover:bg-[#d8ff4d]"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>Download Resume</span>
                </MagneticButton>

                <MagneticButton
                  href={portfolioData.resume.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleUnavailableClick}
                  cursorLabel="VIEW"
                  className="min-h-[44px] w-full min-[420px]:w-auto gap-2.5 rounded-full border border-white/20 bg-[#080808] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F5F5F0] hover:border-[#C8FF00] hover:text-[#C8FF00]"
                >
                  <Eye className="h-4 w-4 shrink-0" />
                  <span>View Resume</span>
                </MagneticButton>
              </div>

              {(resumeAvailable === false || showNotice) && (
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#C8FF00]/30 bg-[#080808] p-4 text-xs sm:text-sm text-[#A0A0A0]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                  <div className="min-w-0 break-words">
                    <span className="font-semibold text-[#F5F5F0]">
                      Resume PDF not uploaded yet.
                    </span>{" "}
                    Place your PDF at{" "}
                    <code className="font-mono-tech text-[#C8FF00] break-all">
                      public{portfolioData.resume.filePath}
                    </code>{" "}
                    to activate instant viewing and downloading.
                  </div>
                </div>
              )}
            </div>

            {/* Document Schematic Card */}
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-2xl border border-white/12 bg-[#080808] p-5 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <FileText className="h-4 w-4 shrink-0 text-[#C8FF00]" />
                    <span className="truncate font-mono-tech text-xs text-[#F5F5F0]">
                      {portfolioData.resume.fileName}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider ${
                      resumeAvailable
                        ? "bg-[#C8FF00]/15 text-[#C8FF00]"
                        : "bg-white/10 text-[#A0A0A0]"
                    }`}
                  >
                    {resumeAvailable ? "READY" : "CONFIGURABLE"}
                  </span>
                </div>

                <div className="my-5 space-y-3 text-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                    <div>
                      <div className="font-heading text-base font-bold text-[#F5F5F0]">
                        {portfolioData.brand.name}
                      </div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C8FF00]">
                        B.Tech CSE &bull; Bhopal, India
                      </div>
                    </div>
                    <span className="font-mono-tech text-[10px] text-[#A0A0A0]">
                      9691742427
                    </span>
                  </div>

                  <div className="space-y-2 text-[#A0A0A0]">
                    <div className="rounded-lg border border-white/8 bg-[#111111] p-3">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C8FF00]">
                        EDUCATION &bull; MAR 2023 – PRESENT
                      </div>
                      <div className="mt-1 font-medium text-[#F5F5F0]">
                        Sagar Institute of Research &amp; Technology – Excellence
                      </div>
                    </div>

                    <div className="rounded-lg border border-white/8 bg-[#111111] p-3">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C8FF00]">
                        RESUME PROJECTS
                      </div>
                      <div className="mt-1 font-medium text-[#F5F5F0]">
                        Hyper Local Event Hub &bull; Hotel Recipe Management System
                      </div>
                    </div>

                    <div className="rounded-lg border border-white/8 bg-[#111111] p-3">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C8FF00]">
                        CERTIFICATION &amp; HACKATHON
                      </div>
                      <div className="mt-1 text-[#F5F5F0]">
                        MERN Fullstack (Sheryians, May 2026) &bull; HackInMotion 2026
                      </div>
                    </div>
                  </div>
                </div>

                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#A0A0A0] break-all">
                  PATH: {portfolioData.resume.filePath}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
