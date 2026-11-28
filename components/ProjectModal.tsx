"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, Check, AlertCircle } from "lucide-react";
import type { ProjectItem } from "@/lib/portfolio-data";
import { isPlaceholderUrl } from "@/lib/utils";
import { ProjectVisual } from "@/components/ProjectVisual";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-2xl sm:rounded-3xl border border-white/15 bg-[#111111] p-5 sm:p-10 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.2em]">
                  <span className="text-[#C8FF00]">
                    PROJECT {project.number}
                  </span>
                  <span className="text-white/25">/</span>
                  <span className="text-[#A0A0A0]">{project.category}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F5F5F0]">
                  {project.shortTitle}
                </h3>
                <p className="mt-1 text-sm text-[#A0A0A0]">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#F5F5F0] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Visual Preview */}
            <div className="mt-6">
              <ProjectVisual
                type={project.visualType}
                number={project.number}
              />
            </div>

            {/* Description & Features */}
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8FF00] mb-2">
                  OVERVIEW
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#F5F5F0]/90">
                  {project.description}
                </p>

                <p className="mt-6 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8FF00] mb-3">
                  TECHNOLOGY STACK
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-[#080808] px-3.5 py-1.5 font-mono-tech text-xs text-[#F5F5F0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-5">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8FF00] mb-3">
                  KEY CAPABILITIES
                </p>
                <ul className="space-y-2.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#A0A0A0]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Links Footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#080808] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F5F0] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>Source Code</span>
                </a>

                {!isPlaceholderUrl(project.liveUrl) ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8FF00] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#080808] hover:bg-[#d8ff4d] transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-[#080808] px-4 py-2.5 font-mono-tech text-[11px] text-[#A0A0A0] break-words">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#C8FF00]" />
                    <span>Live URL configurable in portfolio-data.ts</span>
                  </span>
                )}
              </div>

              <span className="font-mono-tech text-[11px] text-[#A0A0A0]">
                {project.accentNote}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
