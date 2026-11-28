"use client";

import React from "react";
import {
  Ticket,
  Tractor,
  Building2,
  Navigation,
} from "lucide-react";
import type { ProjectItem } from "@/lib/portfolio-data";

interface ProjectVisualProps {
  type: ProjectItem["visualType"];
  number: string;
}

/**
 * Custom interactive architectural UI preview for each project.
 * Represents real workflows without fabricating external screenshots.
 */
export function ProjectVisual({ type, number }: ProjectVisualProps) {
  if (type === "eventhub") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0c0e] p-4 sm:p-7 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <Ticket className="h-4 w-4 shrink-0 text-[#C8FF00]" />
            <span className="truncate font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#F5F5F0]">
              EVENT HUB // BOOKING ENGINE
            </span>
          </div>
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#A0A0A0]">
            CONCEPT PREVIEW #{number}
          </span>
        </div>

        <div className="my-5 space-y-3.5">
          {/* Seat & Hall Grid */}
          <div className="rounded-xl border border-white/10 bg-[#121316] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#A0A0A0]">
                HALL &amp; SEAT ALLOCATION MATRIX
              </span>
              <span className="rounded bg-[#C8FF00]/15 px-2 py-0.5 font-mono-tech text-[9px] text-[#C8FF00]">
                AUTH PROTECTED
              </span>
            </div>
            <div className="mx-auto mb-3 h-1 w-3/4 rounded-full bg-gradient-to-r from-transparent via-[#C8FF00]/60 to-transparent" />
            <div className="grid grid-cols-8 gap-1.5 max-w-[260px] mx-auto">
              {Array.from({ length: 24 }).map((_, idx) => {
                const selected = idx === 11 || idx === 12;
                const reserved = idx === 3 || idx === 4 || idx === 18;
                return (
                  <div
                    key={idx}
                    className={`h-4 rounded-sm border ${
                      selected
                        ? "border-[#C8FF00] bg-[#C8FF00]"
                        : reserved
                        ? "border-white/10 bg-white/15"
                        : "border-white/15 bg-transparent"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {["Movies & Events", "Hall Control", "Booking Pass"].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-white/10 bg-[#121316] px-3 py-2.5 text-center font-mono-tech text-[10px] uppercase tracking-wider text-[#F5F5F0]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#A0A0A0]">
          <span>VENUES • MOVIES • ADMIN</span>
          <span className="text-[#C8FF00]">MONGODB PERSISTENCE</span>
        </div>
      </div>
    );
  }

  if (type === "tractor") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0d09] p-4 sm:p-7 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <Tractor className="h-4 w-4 shrink-0 text-[#C8FF00]" />
            <span className="truncate font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#F5F5F0]">
              TRACTORCONNECT // FIELD DISPATCH
            </span>
          </div>
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#A0A0A0]">
            CONCEPT PREVIEW #{number}
          </span>
        </div>

        <div className="my-5 space-y-3">
          <div className="rounded-xl border border-white/10 bg-[#121510] p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#A0A0A0]">
                LOCATION-BASED FIELD ROUTE
              </span>
              <Navigation className="h-3.5 w-3.5 text-[#C8FF00]" />
            </div>
            <svg viewBox="0 0 320 96" className="w-full h-24">
              <path
                d="M 24 72 C 85 18, 145 84, 210 34 C 245 10, 278 46, 296 28"
                fill="none"
                stroke="#C8FF00"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <circle cx="24" cy="72" r="5" fill="#F5F5F0" />
              <circle cx="210" cy="34" r="5" fill="#C8FF00" />
              <circle cx="296" cy="28" r="6" fill="none" stroke="#C8FF00" strokeWidth="2" />
              <text
                x="18"
                y="90"
                fill="#A0A0A0"
                fontSize="8"
                style={{ fontFamily: "var(--font-mono), monospace" }}
              >
                FARMER BOOKING
              </text>
              <text
                x="176"
                y="56"
                fill="#C8FF00"
                fontSize="8"
                style={{ fontFamily: "var(--font-mono), monospace" }}
              >
                DRIVER WORKFLOW
              </text>
              <text
                x="252"
                y="16"
                fill="#F5F5F0"
                fontSize="8"
                style={{ fontFamily: "var(--font-mono), monospace" }}
              >
                FIELD SITE
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-white/10 bg-[#121510] p-3">
              <div className="font-mono-tech text-[10px] text-[#C8FF00]">
                01 / BOOKING
              </div>
              <div className="mt-1 text-xs font-medium text-[#F5F5F0]">
                Service &amp; Plot Selection
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#121510] p-3">
              <div className="font-mono-tech text-[10px] text-[#C8FF00]">
                02 / TRACKING
              </div>
              <div className="mt-1 text-xs font-medium text-[#F5F5F0]">
                Driver &amp; Admin Sync
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#A0A0A0]">
          <span>AGRITECH OPERATIONS</span>
          <span className="text-[#C8FF00]">FULL STACK MERN</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0c] p-4 sm:p-7 flex flex-col justify-between">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <Building2 className="h-4 w-4 shrink-0 text-[#C8FF00]" />
          <span className="truncate font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#F5F5F0]">
            CIVICCONNECT // CITY PORTAL
          </span>
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#A0A0A0]">
          CONCEPT PREVIEW #{number}
        </span>
      </div>

      <div className="my-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { code: "SVC-01", label: "Municipal Services" },
          { code: "SVC-02", label: "Public Utilities" },
          { code: "SVC-03", label: "Citizen Requests" },
          { code: "SVC-04", label: "Digital Directory" },
        ].map((tile) => (
          <div
            key={tile.code}
            className="rounded-xl border border-white/10 bg-[#121214] p-4 flex flex-col justify-between min-h-[78px]"
          >
            <span className="font-mono-tech text-[9px] tracking-[0.2em] text-[#C8FF00]">
              {tile.code}
            </span>
            <span className="text-xs sm:text-sm font-medium text-[#F5F5F0]">
              {tile.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#A0A0A0]">
        <span>CITIZEN-FIRST ACCESS</span>
        <span className="text-[#C8FF00]">SMART CITY CONCEPT</span>
      </div>
    </div>
  );
}
