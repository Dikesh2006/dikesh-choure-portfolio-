"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Desktop-only custom dual-layer cursor (precision dot + trailing circular outline).
 * Automatically disabled on touch/mobile devices and when prefers-reduced-motion is enabled.
 */
export function CustomCursor() {
  const dotWrapperRef = useRef<HTMLDivElement | null>(null);
  const ringWrapperRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // 1. Detect desktop fine-pointer capability & reduced-motion preference dynamically
  useEffect(() => {
    if (typeof window === "undefined") return;

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      const shouldEnable = pointerQuery.matches && !motionQuery.matches;
      setEnabled(shouldEnable);
    };

    evaluate();

    const onTouchStart = () => {
      setEnabled(false);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        setEnabled(false);
      }
    };

    pointerQuery.addEventListener("change", evaluate);
    motionQuery.addEventListener("change", evaluate);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      pointerQuery.removeEventListener("change", evaluate);
      motionQuery.removeEventListener("change", evaluate);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  // 2. Initialize GSAP tracking & event listeners ONLY after cursor DOM nodes are mounted
  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("has-custom-cursor");
      return;
    }

    const dot = dotWrapperRef.current;
    const ring = ringWrapperRef.current;
    if (!dot || !ring) {
      document.body.classList.remove("has-custom-cursor");
      return;
    }

    document.body.classList.add("has-custom-cursor");

    // Center both cursor layers around the exact pointer coordinate
    gsap.set([dot, ring], {
      xPercent: -50,
      yPercent: -50,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      opacity: 0,
    });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.24, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.24, ease: "power3.out" });

    let isVisible = false;
    let lastHover = false;
    let lastLabel = "";

    const showCursor = () => {
      if (!isVisible) {
        isVisible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: "auto" });
      }
    };

    const updateHoverState = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      const interactive = el?.closest(
        "[data-cursor], a, button, [role='button'], input, textarea, select"
      ) as HTMLElement | null;

      const nextHover = Boolean(interactive);
      const rawLabel = interactive?.getAttribute("data-cursor") ?? "";
      const nextLabel =
        rawLabel && rawLabel !== "ACTION" ? rawLabel : "";

      if (nextHover !== lastHover) {
        lastHover = nextHover;
        setIsHovering(nextHover);
      }
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setLabel(nextLabel);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      showCursor();
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      updateHoverState(e.target);
    };

    const onMouseMove = (e: MouseEvent) => {
      showCursor();
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      updateHoverState(e.target);
    };

    const onMouseLeave = () => {
      isVisible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.18, overwrite: "auto" });
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      gsap.killTweensOf([dot, ring]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Outer positioned wrapper controlled exclusively by GSAP x/y */}
      <div
        ref={dotWrapperRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform"
      >
        <div
          className={`rounded-full bg-[#C8FF00] transition-[width,height,transform,opacity] duration-200 ease-out ${
            isHovering
              ? "h-1.5 w-1.5 scale-50 opacity-80"
              : isPressed
              ? "h-2 w-2 scale-75 opacity-100"
              : "h-2 w-2 scale-100 opacity-100"
          }`}
        />
      </div>

      {/* Outer ring wrapper controlled exclusively by GSAP x/y */}
      <div
        ref={ringWrapperRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,transform] duration-250 ease-out ${
            isPressed ? "scale-90" : "scale-100"
          } ${
            label
              ? "h-14 w-14 border-[#C8FF00] bg-[#C8FF00]/90 text-[#080808] shadow-[0_0_24px_rgba(200,255,0,0.3)]"
              : isHovering
              ? "h-11 w-11 border-[#C8FF00] bg-[#C8FF00]/12 backdrop-blur-[1px]"
              : "h-8 w-8 border-[#F5F5F0]/45 bg-transparent"
          }`}
        >
          {label && (
            <span className="font-mono-tech text-[9px] font-bold tracking-widest uppercase text-[#080808]">
              {label}
            </span>
          )}
        </div>
      </div>
    </>
  );
}
