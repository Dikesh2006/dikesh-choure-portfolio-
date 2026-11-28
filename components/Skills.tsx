"use client";

import React, { useState } from "react";
import gsap from "gsap";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Layers, Database, Cpu, Wrench } from "lucide-react";
import {
  portfolioData,
  type SkillCategory,
  type SkillItem,
} from "@/lib/portfolio-data";
import { useGsapScope } from "@/hooks/useGsap";

const CATEGORIES: Array<{ id: "ALL" | SkillCategory; label: string }> = [
  { id: "ALL", label: "All Stack" },
  { id: "FRONTEND", label: "Frontend" },
  { id: "BACKEND", label: "Backend" },
  { id: "DATABASE", label: "Database" },
  { id: "PROGRAMMING", label: "Programming" },
  { id: "TOOLS", label: "Tools" },
];

const categoryIconMap: Record<SkillCategory, React.ReactNode> = {
  FRONTEND: <Layers className="h-4 w-4 text-[#C8FF00]" />,
  BACKEND: <Terminal className="h-4 w-4 text-[#C8FF00]" />,
  DATABASE: <Database className="h-4 w-4 text-[#C8FF00]" />,
  PROGRAMMING: <Cpu className="h-4 w-4 text-[#C8FF00]" />,
  TOOLS: <Wrench className="h-4 w-4 text-[#C8FF00]" />,
};

/**
 * Interactive Skills Playground ("MY DIGITAL TOOLKIT.")
 * Combines category filtering, interactive hover inspector, spotlight matrix,
 * and kinetic marquee ribbon — without invented percentages.
 */
export function Skills() {
  const [activeCategory, setActiveCategory] = useState<"ALL" | SkillCategory>(
    "ALL"
  );
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | undefined>(
    () => portfolioData.skills[3] ?? portfolioData.skills[0]
  );

  const scopeRef = useGsapScope<HTMLElement>((_, reduced) => {
    if (reduced) return;

    gsap.fromTo(
      ".skills-reveal",
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top 75%",
          once: true,
        },
      }
    );
  }, []);

  const filteredSkills =
    activeCategory === "ALL"
      ? portfolioData.skills
      : portfolioData.skills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      ref={scopeRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Eyebrow */}
        <div className="skills-reveal mb-10 sm:mb-12 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs text-[#C8FF00]">03 //</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#A0A0A0]">
              TECHNOLOGIES &amp; CRAFT
            </span>
          </div>
          <span className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#A0A0A0]">
            {portfolioData.skills.length} CORE TECHNOLOGIES
          </span>
        </div>

        {/* Heading + Filter Row */}
        <div className="skills-reveal flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[clamp(2.2rem,8.5vw,4.5rem)] font-extrabold uppercase tracking-tight text-[#F5F5F0] leading-[0.92]">
            MY DIGITAL
            <br />
            <span className="text-[#C8FF00]">TOOLKIT.</span>
          </h2>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[38px] rounded-full px-3.5 sm:px-4 py-2 font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] transition-all duration-300 ${
                    active
                      ? "bg-[#C8FF00] text-[#080808] font-bold"
                      : "border border-white/12 bg-[#111111] text-[#A0A0A0] hover:border-white/30 hover:text-[#F5F5F0]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Playground Split: Interactive Inspector + Tech Matrix */}
        <div className="skills-reveal mt-10 sm:mt-14 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Left Inspector Panel */}
          <div className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-28 rounded-2xl border border-white/12 bg-[#111111] p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#A0A0A0]">
                  ACTIVE INSPECTOR
                </span>
                {selectedSkill && (
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#C8FF00]">
                    {categoryIconMap[selectedSkill.category]}
                    {selectedSkill.category}
                  </span>
                )}
              </div>

              {selectedSkill && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedSkill.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className="py-7"
                  >
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F5F0]">
                      {selectedSkill.name}
                    </h3>
                    {selectedSkill.badge && (
                      <span className="mt-3 inline-block rounded-full border border-[#C8FF00]/40 bg-[#C8FF00]/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8FF00]">
                        {selectedSkill.badge}
                      </span>
                    )}
                    <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
                      {selectedSkill.note}
                    </p>
                  </motion.div>
                </AnimatePresence>
              )}

              <div className="border-t border-white/10 pt-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A0A0A0]">
                Hover or tap any technology tile to inspect workflow focus.
              </div>
            </div>
          </div>

          {/* Right Interactive Technology Matrix */}
          <div className="min-w-0 lg:col-span-8">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5"
            >
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, idx) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <motion.button
                      layout
                      key={skill.name}
                      type="button"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      onMouseEnter={() => setSelectedSkill(skill)}
                      onFocus={() => setSelectedSkill(skill)}
                      onClick={() => setSelectedSkill(skill)}
                      data-cursor="INSPECT"
                      className={`group relative flex min-h-[116px] sm:min-h-[126px] min-w-0 flex-col justify-between rounded-2xl border p-4 sm:p-5 text-left transition-all duration-300 ${
                        isSelected
                          ? "border-[#C8FF00] bg-[#14170c] shadow-[0_0_30px_rgba(200,255,0,0.08)]"
                          : "border-white/12 bg-[#111111]/90 hover:border-white/30 hover:bg-[#151515]"
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A0A0A0]">
                          {String(idx + 1).padStart(2, "0")}
                          {" // "}
                          {skill.category}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full transition-transform duration-300 ${
                            isSelected
                              ? "scale-125 bg-[#C8FF00]"
                              : "bg-white/20 group-hover:bg-[#C8FF00]"
                          }`}
                        />
                      </div>

                      <div className="mt-4">
                        <div className="font-heading text-lg sm:text-xl font-bold tracking-tight text-[#F5F5F0] group-hover:text-[#C8FF00] transition-colors">
                          {skill.name}
                        </div>
                        {skill.badge && (
                          <span className="mt-1.5 inline-block font-mono-tech text-[10px] uppercase tracking-wider text-[#C8FF00]/90">
                            ● {skill.badge}
                          </span>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Kinetic Typography Ribbon */}
      <div className="mt-20 border-y border-white/10 bg-[#111111]/60 py-5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {[...portfolioData.skills, ...portfolioData.skills].map((s, idx) => (
            <span
              key={`${s.name}-${idx}`}
              className="inline-flex items-center gap-8 font-display text-lg sm:text-2xl font-bold uppercase tracking-wider text-[#F5F5F0]/75"
            >
              <span>{s.name}</span>
              <span className="text-[#C8FF00] text-sm">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
