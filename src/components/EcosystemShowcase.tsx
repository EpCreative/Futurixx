"use client";

import { useState } from "react";
import { ArrowUpRight, FileText, MapPin } from "lucide-react";
import { BUSINESSES, type BusinessItem } from "@/data/futurixx";
import BusinessModal from "./BusinessModal";

interface EcosystemShowcaseProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  isLight?: boolean;
}

export default function EcosystemShowcase({
  activeIndex,
  onSelectIndex,
  isLight = false,
}: EcosystemShowcaseProps) {
  const [modalBusiness, setModalBusiness] = useState<BusinessItem | null>(null);
  const active = BUSINESSES[activeIndex] ?? BUSINESSES[0];

  return (
    <section
      id="negocios"
      className={`relative border-t py-24 transition-colors duration-300 ${
        isLight
          ? "border-[#0D0F14]/10 bg-white text-[#0D0F14]"
          : "border-white/10 bg-[#07090F] text-white"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className={`font-mono text-xs tracking-[0.22em] uppercase ${
                isLight ? "text-[#0D0F14]/50" : "text-white/50"
              }`}
            >
              PORTFÓLIO DA HOLDING • 01 — 03
            </p>
            <h2
              className={`mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl ${
                isLight ? "text-[#0D0F14]" : "text-white"
              }`}
            >
              Três operações independentes.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {BUSINESSES.map((biz, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={biz.id}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  className={`rounded-full border px-4 py-2 font-mono text-xs tracking-wider transition ${
                    selected
                      ? isLight
                        ? "border-[#0D0F14] bg-[#0D0F14] text-white"
                        : "border-white bg-white text-[#05060A]"
                      : isLight
                      ? "border-[#0D0F14]/15 bg-[#F5F6F8] text-[#0D0F14]/70 hover:border-[#0D0F14]/35 hover:text-[#0D0F14]"
                      : "border-white/15 bg-white/5 text-white/70 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {biz.number} {biz.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Dossier Card */}
        <div
          className={`mt-10 grid items-center gap-8 rounded-3xl border p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 ${
            isLight
              ? "border-[#0D0F14]/10 bg-[#F6F7FA]"
              : "border-white/10 bg-[#0B0E17]"
          }`}
        >
          <div
            className={`relative aspect-[3/2] overflow-hidden rounded-2xl border lg:col-span-6 ${
              isLight
                ? "border-[#0D0F14]/10 bg-white"
                : "border-white/10 bg-[#080A10]"
            }`}
          >
            <img
              src={active.media.src}
              alt={active.media.alt}
              className="h-full w-full object-cover object-center"
            />
            <span className="absolute left-4 top-4 z-10 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[11px] tracking-widest text-white/85 backdrop-blur-md">
              {active.media.slotLabel}
            </span>
            {active.featuredQuantity && (
              <div className="absolute bottom-4 right-4 z-10 rounded-2xl border border-white/15 bg-black/70 px-4 py-2.5 text-right backdrop-blur-md">
                <p className="font-display text-2xl font-bold leading-none text-white">
                  {active.featuredQuantity.value}
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-widest text-white/65 uppercase">
                  {active.featuredQuantity.label}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-3">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: active.accentHex }}
                />
                <span
                  className={`font-mono text-xs tracking-[0.2em] uppercase ${
                    isLight ? "text-[#0D0F14]/60" : "text-white/60"
                  }`}
                >
                  {active.category}
                </span>
              </div>

              <h3
                className={`mt-3 font-display text-3xl font-bold sm:text-4xl ${
                  isLight ? "text-[#0D0F14]" : "text-white"
                }`}
              >
                {active.name}
              </h3>

              <p
                className={`mt-2 inline-flex items-center gap-1.5 text-sm ${
                  isLight ? "text-[#0D0F14]/60" : "text-white/60"
                }`}
              >
                <MapPin className="h-3.5 w-3.5" />
                {active.location}
              </p>

              <p
                className={`mt-5 text-base leading-relaxed ${
                  isLight ? "text-[#0D0F14]/80" : "text-white/80"
                }`}
              >
                {active.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {active.metadata.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full border px-3 py-1 text-xs ${
                      isLight
                        ? "border-[#0D0F14]/12 bg-white text-[#0D0F14]/75"
                        : "border-white/12 bg-white/5 text-white/75"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`mt-8 flex flex-wrap items-center gap-3 border-t pt-6 ${
                isLight ? "border-[#0D0F14]/10" : "border-white/10"
              }`}
            >
              <a
                href={active.primaryActionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${
                  isLight
                    ? "bg-[#0D0F14] text-white hover:bg-[#0D0F14]/90"
                    : "bg-white text-[#05060A] hover:bg-white/90"
                }`}
              >
                {active.primaryActionLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => setModalBusiness(active)}
                className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition ${
                  isLight
                    ? "border-[#0D0F14]/20 bg-white text-[#0D0F14] hover:border-[#0D0F14]/40 hover:bg-[#ECEEF3]"
                    : "border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
                }`}
              >
                <FileText
                  className={`h-4 w-4 ${
                    isLight ? "text-[#0D0F14]/75" : "text-white/75"
                  }`}
                />
                Ver informações
              </button>
            </div>
          </div>
        </div>
      </div>

      <BusinessModal
        business={modalBusiness}
        onClose={() => setModalBusiness(null)}
        isLight={isLight}
      />
    </section>
  );
}
