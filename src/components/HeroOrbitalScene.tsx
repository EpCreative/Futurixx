"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroOrbitalSceneProps {
  activeIndex: number;
  dragDelta: number;
  accentHex: string;
  isLight?: boolean;
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.35, "rgba(255, 255, 255, 0.7)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

export default function HeroOrbitalScene({
  activeIndex,
  dragDelta,
  accentHex,
  isLight = false,
}: HeroOrbitalSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ activeIndex, dragDelta, accentHex, isLight });

  useEffect(() => {
    stateRef.current = { activeIndex, dragDelta, accentHex, isLight };
  }, [activeIndex, dragDelta, accentHex, isLight]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    const particleTex = createSoftParticleTexture();

    // Layer 1: Crisp white/silver deep starfield
    const starCount = 180;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = seed1 - Math.floor(seed1);
      const r2 = seed2 - Math.floor(seed2);
      const r3 = seed3 - Math.floor(seed3);

      starPositions[i * 3] = (r1 - 0.5) * 24;
      starPositions[i * 3 + 1] = (r2 - 0.5) * 14;
      starPositions[i * 3 + 2] = -r3 * 10 - 0.5;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3)
    );
    const starMat = new THREE.PointsMaterial({
      color: 0xe2e8f0,
      map: particleTex,
      size: 0.11,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // Layer 2: Soft accent-tinted bokeh dust
    const bokehCount = 42;
    const bokehPositions = new Float32Array(bokehCount * 3);
    for (let i = 0; i < bokehCount; i++) {
      const seed1 = Math.sin((i + 50) * 19.19) * 24634.6345;
      const seed2 = Math.sin((i + 50) * 47.73) * 24634.6345;
      const seed3 = Math.sin((i + 50) * 91.11) * 24634.6345;
      const r1 = seed1 - Math.floor(seed1);
      const r2 = seed2 - Math.floor(seed2);
      const r3 = seed3 - Math.floor(seed3);

      bokehPositions[i * 3] = (r1 - 0.5) * 18;
      bokehPositions[i * 3 + 1] = (r2 - 0.5) * 10;
      bokehPositions[i * 3 + 2] = -r3 * 6 - 0.5;
    }
    const bokehGeo = new THREE.BufferGeometry();
    bokehGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(bokehPositions, 3)
    );
    const bokehMat = new THREE.PointsMaterial({
      color: new THREE.Color(accentHex),
      map: particleTex,
      size: 0.24,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const bokehField = new THREE.Points(bokehGeo, bokehMat);
    scene.add(bokehField);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const targetColor = new THREE.Color(accentHex);
    const lightStarColor = new THREE.Color(0x334155);
    const darkStarColor = new THREE.Color(0xe2e8f0);
    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      const {
        activeIndex: idx,
        dragDelta: drag,
        accentHex: hex,
        isLight: lightMode,
      } = stateRef.current;

      targetColor.set(hex);
      bokehMat.color.lerp(targetColor, 0.08);

      const desiredBlending = lightMode
        ? THREE.NormalBlending
        : THREE.AdditiveBlending;
      if (starMat.blending !== desiredBlending) {
        starMat.blending = desiredBlending;
        starMat.opacity = lightMode ? 0.35 : 0.72;
        starMat.needsUpdate = true;
      }
      if (bokehMat.blending !== desiredBlending) {
        bokehMat.blending = desiredBlending;
        bokehMat.opacity = lightMode ? 0.28 : 0.42;
        bokehMat.needsUpdate = true;
      }
      starMat.color.lerp(lightMode ? lightStarColor : darkStarColor, 0.1);

      if (!prefersReducedMotion) {
        const targetRotY = pointer.x * 0.1 + idx * -0.08 + drag * 0.0008;
        const targetRotX = -pointer.y * 0.06;

        starField.rotation.y += (targetRotY - starField.rotation.y) * 0.05;
        starField.rotation.x += (targetRotX - starField.rotation.x) * 0.05;
        starField.rotation.z = elapsed * 0.012;

        bokehField.rotation.y +=
          (targetRotY * 1.4 - bokehField.rotation.y) * 0.04;
        bokehField.rotation.x +=
          (targetRotX * 1.4 - bokehField.rotation.x) * 0.04;
        bokehField.rotation.z = -elapsed * 0.018;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      starGeo.dispose();
      starMat.dispose();
      bokehGeo.dispose();
      bokehMat.dispose();
      particleTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
