"use client";

import React from "react";
import { ArrowUpRight, Github, ExternalLink, Maximize2 } from "lucide-react";
import type { ProjectItem } from "@/lib/portfolio-data";
import { isPlaceholderUrl } from "@/lib/utils";
import { MagneticButton } from "@/components/MagneticButton";
import { ProjectVisual } from "@/components/ProjectVisual";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

/**
 * Asymmetric, alternating editorial project showcase block.
 * Each project alternates layout geometry to avoid repetitive grid cards.
 */
export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const isReversed = index % 2 === 1;
  const hasLiveDemo = !isPlaceholderUrl(project.liveUrl);

  return (
    <article className="project-showcase-item group relative rounded-2xl sm:rounded-3xl border border-white/12 bg-[#111111]/75 p-4 sm:p-8 lg:p-10 transition-colors duration-500 hover:border-[#C8FF00]/45">
      <div
        className={`grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12 items-center`}
      >
        {/* Visual Frame */}
        <div
          className={`min-w-0 lg:col-span-6 ${
            isReversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div
            onClick={() => onSelect(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(project);
              }
            }}
            data-cursor="EXPLORE"
            aria-label={`Inspect ${project.shortTitle} details`}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080808] p-2 transition-transform duration-500 group-hover:scale-[1.015] focus:outline-none focus:ring-2 focus:ring-[#C8FF00]"
          >
            <div className="transition-transform duration-700 group-hover:scale-[1.02]">
              <ProjectVisual
                type={project.visualType}
                number={project.number}
              />
            </div>

            {/* Subtle top-right expand pill */}
            <div className="pointer-events-none absolute right-5 bottom-5 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#080808]/90 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#F5F5F0] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <Maximize2 className="h-3 w-3 text-[#C8FF00]" />
              <span>View Details</span>
            </div>
          </div>
        </div>

        {/* Editorial Details */}
        <div
          className={`min-w-0 lg:col-span-6 flex flex-col justify-between ${
            isReversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div>
            {/* Project Number & Category */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#C8FF00]">
                  {project.number}
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#A0A0A0]">
                  {project.category}
                </span>
              </div>
              <span className="font-mono-tech text-[11px] text-[#A0A0A0]">
                {project.accentNote}
              </span>
            </div>

            {/* Title */}
            <h3 className="mt-6 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F5F5F0] leading-[1.05] group-hover:text-[#C8FF00] transition-colors duration-300">
              {project.shortTitle}
            </h3>
            <p className="mt-1.5 font-heading text-sm sm:text-base font-medium text-[#A0A0A0]">
              {project.subtitle}
            </p>

            {/* Description */}
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
              {project.description}
            </p>

            {/* Key Feature Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.features.slice(0, 5).map((feature) => (
                <span
                  key={feature}
                  className="rounded-lg border border-white/10 bg-[#080808] px-3 py-1 text-xs text-[#F5F5F0]/85"
                >
                  {feature}
                </span>
              ))}
            </div>

            {/* Tech Stack */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A0A0A0] mr-1">
                STACK:
              </span>
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#C8FF00]/25 bg-[#C8FF00]/8 px-3 py-1 font-mono-tech text-[11px] text-[#C8FF00]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
            <MagneticButton
              onClick={() => onSelect(project)}
              cursorLabel="VIEW"
              className="gap-2 rounded-full bg-[#C8FF00] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#080808] hover:bg-[#d8ff4d]"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              cursorLabel="CODE"
              className="gap-2 rounded-full border border-white/15 bg-[#080808] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F5F0] hover:border-[#C8FF00] hover:text-[#C8FF00]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </MagneticButton>

            <MagneticButton
              href={hasLiveDemo ? project.liveUrl : undefined}
              onClick={
                hasLiveDemo ? undefined : () => onSelect(project)
              }
              target={hasLiveDemo ? "_blank" : undefined}
              rel={hasLiveDemo ? "noopener noreferrer" : undefined}
              cursorLabel="LIVE"
              className="gap-2 rounded-full border border-white/15 bg-[#080808] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#A0A0A0] hover:border-[#C8FF00] hover:text-[#C8FF00]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{hasLiveDemo ? "Live Demo" : "Preview"}</span>
            </MagneticButton>
          </div>
        </div>
      </div>
    </article>
  );
}
