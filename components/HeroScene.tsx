"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/animations";

/**
 * Interactive Three.js + custom GLSL shader architectural core & particle field.
 * Represents modular full-stack systems (interconnected nodes + kinetic shader core).
 * Automatically adapts to mobile viewports, pauses when off-screen, and falls back
 * gracefully when WebGL is unavailable or reduced-motion is enabled.
 */
export function HeroScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (prefersReducedMotion()) {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.innerWidth < 768;

    const testCanvas = document.createElement("canvas");
    const hasWebGL = Boolean(
      testCanvas.getContext("webgl2") || testCanvas.getContext("webgl")
    );
    if (!hasWebGL) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: testCanvas,
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 8.2 : 6.4);

    // Architectural cluster positioned slightly right on desktop for asymmetric balance
    const rootGroup = new THREE.Group();
    rootGroup.position.x = isMobile ? 0 : 1.75;
    rootGroup.position.y = isMobile ? -0.4 : 0.1;
    scene.add(rootGroup);

    // 1. Custom GLSL Vertex/Fragment Shader Sphere (organic developer energy core)
    const shaderUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorPrimary: { value: new THREE.Color("#C8FF00") },
      uColorSecondary: { value: new THREE.Color("#1E2412") },
    };

    const vertexShader = `
      uniform float uTime;
      uniform vec2 uMouse;
      varying vec3 vNormal;
      varying float vDisplacement;

      float wave(vec3 p) {
        return sin(p.x * 2.6 + uTime * 0.85) *
               cos(p.y * 2.4 - uTime * 0.7) *
               sin(p.z * 2.2 + uTime * 0.55);
      }

      void main() {
        vNormal = normalize(normalMatrix * normal);
        float mouseEffect = (uMouse.x * normal.x + uMouse.y * normal.y) * 0.16;
        float disp = wave(position) * 0.22 + mouseEffect;
        vDisplacement = disp;
        vec3 newPosition = position + normal * disp;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
      }
    `;

    const fragmentShader = `
      uniform vec3 uColorPrimary;
      uniform vec3 uColorSecondary;
      varying vec3 vNormal;
      varying float vDisplacement;

      void main() {
        float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 2.2);
        float pulse = smoothstep(-0.2, 0.25, vDisplacement);
        vec3 base = mix(vec3(0.06, 0.06, 0.06), uColorSecondary, pulse);
        vec3 finalColor = mix(base, uColorPrimary, fresnel * 0.92);
        float alpha = 0.28 + fresnel * 0.58;
        gl_FragColor = vec4(finalColor, alpha);
      }
    `;

    const coreGeo = new THREE.IcosahedronGeometry(1.35, isMobile ? 3 : 5);
    const coreMat = new THREE.ShaderMaterial({
      uniforms: shaderUniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      wireframe: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // 2. Outer architectural orbital rings
    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.012, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.16,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.55, 0.01, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xc8ff00,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 3.4;
    ring2.rotation.z = Math.PI / 5;
    rootGroup.add(ring2);

    // 3. Interactive Particle Field
    const particleCount = isMobile ? 140 : 320;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const accent = new THREE.Color("#C8FF00");
    const muted = new THREE.Color("#F5F5F0");

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.2 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const c = i % 5 === 0 ? accent : muted;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: isMobile ? 0.032 : 0.028,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
    });
    const particlePoints = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particlePoints);

    // Mouse + Scroll state
    const targetMouse = new THREE.Vector2(0, 0);
    const smoothMouse = new THREE.Vector2(0, 0);
    let scrollFactor = 0;
    let isVisible = true;

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY / window.innerHeight, 1.5);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      rootGroup.position.x = window.innerWidth < 768 ? 0 : 1.75;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      smoothMouse.lerp(targetMouse, 0.05);

      shaderUniforms.uTime.value = elapsed;
      shaderUniforms.uMouse.value.copy(smoothMouse);

      coreMesh.rotation.y = elapsed * 0.14 + smoothMouse.x * 0.45;
      coreMesh.rotation.x = elapsed * 0.09 + smoothMouse.y * 0.3;

      ring1.rotation.z = elapsed * 0.12;
      ring2.rotation.y = -elapsed * 0.16;

      particlePoints.rotation.y = elapsed * 0.04 + smoothMouse.x * 0.18;
      particlePoints.rotation.x = smoothMouse.y * 0.12;

      rootGroup.position.y =
        (window.innerWidth < 768 ? -0.4 : 0.1) - scrollFactor * 0.9;
      rootGroup.rotation.z = scrollFactor * 0.35;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      coreGeo.dispose();
      coreMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute right-[-10%] top-[18%] h-[420px] w-[420px] rounded-full bg-[#C8FF00]/10 blur-[120px]" />
        <div className="absolute left-[10%] bottom-[10%] h-[320px] w-[320px] rounded-full bg-white/5 blur-[110px]" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-90"
    />
  );
}
