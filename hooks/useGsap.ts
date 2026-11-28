"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/animations";

/**
 * React-safe GSAP context hook with automatic cleanup and reduced-motion awareness.
 */
export function useGsapScope<T extends HTMLElement = HTMLDivElement>(
  callback: (ctx: gsap.Context, reducedMotion: boolean) => void,
  deps: React.DependencyList = []
) {
  const scopeRef = useRef<T | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    const element = scopeRef.current;
    if (!element) return;

    const reduced = prefersReducedMotion();
    const ctx = gsap.context((self) => {
      callback(self, reduced);
    }, element);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}
