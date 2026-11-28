"use client";

import React, { useState } from "react";
import gsap from "gsap";
import { portfolioData, type ProjectItem } from "@/lib/portfolio-data";
import { useGsapScope } from "@/hooks/useGsap";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";

/**
 * Main Featured Projects showcase ("SELECTED WORKS.").
 */
export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const scopeRef = useGsapScope<HTMLElement>((_, reduced) => {
    if (reduced) return;

    gsap.utils
      .toArray<HTMLElement>(".project-showcase-item")
      .forEach((card) => {
        gsap.fromTo(
          card,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
  }, []);

  return (
    <section
      id="projects"
      ref={scopeRef}
      className="relative overflow-x-clip border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Eyebrow */}
        <div className="mb-10 sm:mb-12 flex flex-wrap items-center justify-between gap-2 sm:gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs text-[#C8FF00]">04 //</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#A0A0A0]">
              CASE STUDIES &amp; BUILDS
            </span>
          </div>
          <span className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#A0A0A0]">
            01 — 0{portfolioData.projects.length} FEATURED
          </span>
        </div>

        {/* Section Title */}
        <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[clamp(2.35rem,9vw,6rem)] font-extrabold uppercase tracking-tight text-[#F5F5F0] leading-[0.9]">
            SELECTED
            <br />
            <span className="text-[#C8FF00]">WORKS.</span>
          </h2>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
            Real-world full-stack applications and civic/booking platform
            architectures engineered with React, Node.js, Express, and MongoDB.
          </p>
        </div>

        {/* Projects Showcase Stack */}
        <div className="mt-12 sm:mt-16 space-y-8 sm:space-y-12 lg:space-y-14">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
