"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { BUSINESSES, SITE_DATA, type BusinessItem } from "@/data/futurixx";
import BusinessModal from "./BusinessModal";

const HeroOrbitalScene = dynamic(() => import("./HeroOrbitalScene"), {
  ssr: false,
});

interface HeroStageProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export default function HeroStage({
  activeIndex,
  onSelectIndex,
}: HeroStageProps) {
  const [dragDelta, setDragDelta] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [modalBusiness, setModalBusiness] = useState<BusinessItem | null>(null);

  const heroWrapperRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const dragStartRef = useRef<number | null>(null);
  const hasDraggedRef = useRef(false);
  const lastScrollZoneRef = useRef<number | null>(null);
  const wheelLockRef = useRef<number>(0);

  const activeBusiness: BusinessItem =
    BUSINESSES[activeIndex] ?? BUSINESSES[0];

  const stepIndex = (delta: number) => {
    const next = (activeIndex + delta + BUSINESSES.length) % BUSINESSES.length;
    setCardTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
    onSelectIndex(next);
  };

  // Scroll-linked card progression while passing through the sticky hero runway
  useEffect(() => {
    const handleScroll = () => {
      const wrapper = heroWrapperRef.current;
      if (!wrapper) return;
      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(wrapper.offsetHeight - window.innerHeight, 1);
      const traveled = Math.min(scrollable, Math.max(0, -rect.top));
      const progress = traveled / scrollable;

      // Only drive card index while inside the hero scroll runway
      if (-rect.top < 20 || -rect.top > scrollable + 40) return;

      const zone = Math.min(
        BUSINESSES.length - 1,
        Math.floor(progress * BUSINESSES.length)
      );
      if (lastScrollZoneRef.current !== zone) {
        lastScrollZoneRef.current = zone;
        setCardTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
        onSelectIndex(zone);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [onSelectIndex]);

  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const horizontalIntent =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
    if (!horizontalIntent) return;

    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 18) return;

    const now = Date.now();
    if (now - wheelLockRef.current < 520) return;
    wheelLockRef.current = now;

    e.preventDefault();
    stepIndex(delta > 0 ? 1 : -1);
  };

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const yPct = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    el.style.setProperty("--mx", `${xPct.toFixed(1)}%`);
    el.style.setProperty("--my", `${yPct.toFixed(1)}%`);
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragStartRef.current = e.clientX;
    hasDraggedRef.current = false;
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current === null) return;
    const delta = e.clientX - dragStartRef.current;
    if (Math.abs(delta) > 8) {
      hasDraggedRef.current = true;
      setIsDragging(true);
      setDragDelta(delta);
    }
  };

  const handleStagePointerUp = () => {
    if (dragStartRef.current === null) return;
    if (hasDraggedRef.current) {
      if (dragDelta > 48) {
        stepIndex(-1);
      } else if (dragDelta < -48) {
        stepIndex(1);
      }
    }
    dragStartRef.current = null;
    setIsDragging(false);
    setDragDelta(0);
    requestAnimationFrame(() => {
      hasDraggedRef.current = false;
    });
  };

  const getRelativeOffset = (index: number) => {
    const total = BUSINESSES.length;
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div ref={heroWrapperRef} className="relative h-[340svh] bg-[#05060A]">
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden bg-[#05060A] pb-10 pt-5"
      >
      {/* 3D Starfield & Bokeh Depth */}
      <HeroOrbitalScene
        activeIndex={activeIndex}
        dragDelta={dragDelta}
        accentHex={activeBusiness.accentHex}
      />

      {/* Subtle radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `radial-gradient(60% 45% at 50% 56%, ${activeBusiness.glowRgba} 0%, rgba(129, 140, 248, 0.12) 40%, rgba(5, 6, 10, 0) 75%)`,
          transition: "background 500ms ease",
        }}
      />

      {/* Minimalist Top Navigation */}
      <header className="relative z-30 mx-auto flex w-full max-w-6xl items-center justify-between px-6">
        <a
          href="#"
          className="font-mono text-xs tracking-[0.26em] text-white/75 uppercase transition hover:text-white"
        >
          FUTURIXX
        </a>
        <nav aria-label="Navegação principal" className="flex items-center gap-7">
          {SITE_DATA.navigation.map((item) => (
            <a
              key={item.target}
              href={item.target}
              className="text-xs font-medium tracking-wide text-white/70 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Wordmark & Headline */}
      <div className="relative z-20 mx-auto mt-4 flex w-full max-w-5xl flex-col items-center px-6 text-center">
        <h1 className="futurixx-wordmark select-none font-display text-[3.2rem] font-bold leading-none tracking-[0.14em] sm:text-[5rem] md:text-[6.25rem]">
          {SITE_DATA.brand.wordmark}
        </h1>
        <p className="mt-3 font-display text-base font-medium tracking-[0.18em] text-white/95 uppercase sm:text-xl">
          {SITE_DATA.hero.headline}
        </p>
        <p className="mt-1.5 max-w-xl text-sm text-white/60 sm:text-base">
          {SITE_DATA.hero.supportingCopy}
        </p>
      </div>

      {/* Larger Interactive Tactile 3D Cards Stage */}
      <div
        className="relative mx-auto mt-2 flex h-[340px] w-full max-w-6xl touch-pan-y select-none items-center justify-center px-4 sm:h-[385px] md:h-[405px]"
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        onWheel={handleStageWheel}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") stepIndex(-1);
          if (e.key === "ArrowRight") stepIndex(1);
        }}
        tabIndex={0}
        role="region"
        aria-label="Portais de negócios da Futurixx"
      >
        <div className="relative z-20 isolate flex h-full w-full items-center justify-center [perspective:1400px]">
          {BUSINESSES.map((biz, idx) => {
            const offset = getRelativeOffset(idx);
            const isCenter = offset === 0;
            const translateX = offset * 345 + dragDelta * 0.45;
            const translateZ = isCenter ? 60 : -95;
            const baseRotateY = offset * -14;
            const scale = isCenter ? 1 : 0.84;

            const tiltX = isCenter && !isDragging ? cardTilt.rx : 0;
            const tiltY = isCenter && !isDragging ? cardTilt.ry : baseRotateY;

            return (
              <article
                key={biz.id}
                onClick={() => {
                  if (hasDraggedRef.current) return;
                  if (isCenter) {
                    setModalBusiness(biz);
                  } else {
                    setCardTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
                    onSelectIndex(idx);
                  }
                }}
                onPointerMove={(e) => {
                  if (!isCenter || isDragging) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const nx = (e.clientX - rect.left) / rect.width - 0.5;
                  const ny = (e.clientY - rect.top) / rect.height - 0.5;
                  setCardTilt({
                    rx: -ny * 10,
                    ry: nx * 12,
                    gx: (nx + 0.5) * 100,
                    gy: (ny + 0.5) * 100,
                  });
                }}
                onPointerLeave={() => {
                  if (isCenter) {
                    setCardTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
                  }
                }}
                style={{
                  transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${scale})`,
                  transition: isDragging
                    ? "none"
                    : "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, border-color 420ms ease, box-shadow 420ms ease",
                  borderColor: isCenter
                    ? biz.accentHex
                    : "rgba(255, 255, 255, 0.16)",
                  boxShadow: isCenter
                    ? `0 24px 70px -15px ${biz.glowRgba}, 0 0 0 1px rgba(255,255,255,0.14)`
                    : "0 18px 40px -20px rgba(0, 0, 0, 0.9)",
                }}
                className={`group absolute w-[310px] overflow-hidden rounded-2xl border bg-[#0B0D14] sm:w-[400px] md:w-[460px] ${
                  isCenter
                    ? "z-30 cursor-pointer"
                    : "z-10 cursor-pointer opacity-75 hover:opacity-100"
                }`}
              >
                <div className="relative h-[240px] w-full overflow-hidden bg-[#080A10] sm:h-[290px] md:h-[315px]">
                  <img
                    src={biz.media.src}
                    alt={biz.media.alt}
                    draggable={false}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Dynamic specular glare strictly below text layer */}
                  {isCenter && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
                      style={{
                        background: `radial-gradient(circle at ${cardTilt.gx}% ${cardTilt.gy}%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 55%)`,
                      }}
                    />
                  )}

                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#06070B] via-[#06070B]/45 to-black/20" />

                  <span className="absolute left-4 top-4 z-20 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[11px] tracking-widest text-white/90 backdrop-blur-md">
                    {biz.number}
                  </span>

                  <div className="absolute inset-x-5 bottom-5 z-20 flex items-end justify-between gap-3">
                    <div>
                      <h2 className="font-display text-xl font-bold tracking-wide text-white uppercase sm:text-2xl">
                        {biz.name}
                      </h2>
                      <p className="mt-0.5 font-mono text-[11px] tracking-wider text-white/75 uppercase">
                        {biz.category}
                      </p>
                    </div>

                    {isCenter && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalBusiness(biz);
                        }}
                        aria-label={`Abrir ficha e documentos de ${biz.name}`}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-black"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="relative z-20 mx-auto mt-1 flex flex-col items-center gap-2">
        <p className="font-mono text-[11px] tracking-[0.22em] text-white/55 uppercase">
          {activeBusiness.indexLabel} · Role ou clique na operação
        </p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => stepIndex(-1)}
            aria-label="Negócio anterior"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-white/35 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <div className="flex items-center gap-2">
            {BUSINESSES.map((biz, idx) => (
              <button
                key={biz.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-label={`Selecionar ${biz.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-6 bg-white"
                    : "w-1.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => stepIndex(1)}
            aria-label="Próximo negócio"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-white/35 hover:text-white"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Independent Project & Validation Documents Modal */}
      <BusinessModal
        business={modalBusiness}
        onClose={() => setModalBusiness(null)}
      />
      </section>
    </div>
  );
}
