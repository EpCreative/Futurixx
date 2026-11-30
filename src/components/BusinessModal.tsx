"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  MapPin,
  X,
} from "lucide-react";
import type { BusinessItem } from "@/data/futurixx";

interface BusinessModalProps {
  business: BusinessItem | null;
  onClose: () => void;
  isLight?: boolean;
}

export default function BusinessModal({
  business,
  onClose,
  isLight = false,
}: BusinessModalProps) {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!business) return;
    const initial: Record<string, boolean> = {};
    for (const doc of business.documents) {
      initial[doc.id] = doc.status === "ok";
    }
    setCheckedIds(initial);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [business, onClose]);

  if (!business || !mounted) return null;

  const validatedCount = business.documents.filter(
    (doc) => checkedIds[doc.id]
  ).length;
  const allValidated = validatedCount === business.documents.length;

  const toggleDoc = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="business-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-3xl border shadow-2xl ${
          isLight ? "bg-white text-[#0D0F14]" : "bg-[#0A0D14] text-white"
        }`}
        style={{
          borderColor: business.accentHex,
          boxShadow: `0 32px 90px -20px ${business.glowRgba}`,
        }}
      >
        {/* Top bar */}
        <div
          className={`flex items-center justify-between border-b px-6 py-4 ${
            isLight ? "border-[#0D0F14]/10" : "border-white/10"
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-xs ${
                isLight
                  ? "border-[#0D0F14]/15 bg-[#F5F6F8] text-[#0D0F14]/85"
                  : "border-white/15 bg-white/5 text-white/85"
              }`}
            >
              {business.indexLabel}
            </span>
            <span
              className={`font-mono text-xs tracking-[0.2em] uppercase ${
                isLight ? "text-[#0D0F14]/60" : "text-white/60"
              }`}
            >
              {business.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar ficha do projeto"
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
              isLight
                ? "border-[#0D0F14]/15 bg-[#F5F6F8] text-[#0D0F14]/75 hover:border-[#0D0F14]/35 hover:text-[#0D0F14]"
                : "border-white/15 bg-white/5 text-white/75 hover:border-white/35 hover:text-white"
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Centered 3:2 Image Header */}
        <div className="relative aspect-[3/2] max-h-[380px] w-full overflow-hidden bg-[#080A10]">
          <img
            src={business.media.src}
            alt={business.media.alt}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/30 to-transparent" />
          <div className="absolute inset-x-6 bottom-5 z-20 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3
                id="business-modal-title"
                className="font-display text-2xl font-bold text-white uppercase sm:text-3xl"
              >
                {business.name}
              </h3>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-white/70">
                <MapPin className="h-3.5 w-3.5" />
                {business.location}
              </p>
            </div>
            {business.featuredQuantity && (
              <div className="rounded-2xl border border-white/15 bg-black/70 px-3.5 py-2 text-right backdrop-blur-md">
                <p className="font-display text-xl font-bold leading-none text-white">
                  {business.featuredQuantity.value}
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-widest text-white/65 uppercase">
                  {business.featuredQuantity.label}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Project Details + Validation Documents */}
        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <p
              className={`text-sm leading-relaxed sm:text-base ${
                isLight ? "text-[#0D0F14]/80" : "text-white/80"
              }`}
            >
              {business.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {business.metadata.map((item) => (
                <span
                  key={item}
                  className={`rounded-full border px-3 py-1 text-xs ${
                    isLight
                      ? "border-[#0D0F14]/12 bg-[#F5F6F8] text-[#0D0F14]/75"
                      : "border-white/12 bg-white/5 text-white/75"
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Documents & Validation Checklist */}
          <div
            className={`rounded-2xl border p-5 ${
              isLight
                ? "border-[#0D0F14]/10 bg-[#F5F6F8]"
                : "border-white/10 bg-white/[0.03]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText
                  className={`h-4 w-4 ${
                    isLight ? "text-[#0D0F14]/70" : "text-white/70"
                  }`}
                />
                <h4
                  className={`font-mono text-xs tracking-[0.18em] uppercase ${
                    isLight ? "text-[#0D0F14]/85" : "text-white/85"
                  }`}
                >
                  Governança & Dados da Operação
                </h4>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                  allValidated
                    ? isLight
                      ? "bg-emerald-600/15 text-emerald-700"
                      : "bg-emerald-500/15 text-emerald-300"
                    : isLight
                    ? "bg-amber-600/15 text-amber-700"
                    : "bg-amber-500/15 text-amber-300"
                }`}
              >
                {validatedCount}/{business.documents.length} conferidos
              </span>
            </div>

            <ul
              className={`mt-4 divide-y ${
                isLight ? "divide-[#0D0F14]/8" : "divide-white/8"
              }`}
            >
              {business.documents.map((doc) => {
                const checked = !!checkedIds[doc.id];
                return (
                  <li key={doc.id} className="py-2.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => toggleDoc(doc.id)}
                      className="flex w-full items-center justify-between gap-4 text-left transition hover:opacity-90"
                    >
                      <div className="min-w-0">
                        <p
                          className={`font-mono text-[11px] tracking-wider uppercase ${
                            isLight ? "text-[#0D0F14]/50" : "text-white/50"
                          }`}
                        >
                          {doc.label}
                        </p>
                        <p
                          className={`truncate text-sm ${
                            isLight ? "text-[#0D0F14]/90" : "text-white/90"
                          }`}
                        >
                          {doc.value}
                        </p>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[11px] ${
                          checked
                            ? isLight
                              ? "border-emerald-600/30 bg-emerald-600/10 text-emerald-700"
                              : "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                            : isLight
                            ? "border-[#0D0F14]/15 bg-white text-[#0D0F14]/50"
                            : "border-white/15 bg-white/5 text-white/50"
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {checked ? "OK" : "Conferir"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Actions */}
          <div
            className={`flex flex-wrap items-center justify-between gap-4 border-t pt-5 ${
              isLight ? "border-[#0D0F14]/10" : "border-white/10"
            }`}
          >
            <a
              href={business.primaryActionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                isLight
                  ? "bg-[#0D0F14] text-white hover:bg-[#0D0F14]/90"
                  : "bg-white text-[#05060A] hover:bg-white/90"
              }`}
            >
              {business.primaryActionLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className={`rounded-full border px-5 py-2.5 font-mono text-xs tracking-wider uppercase transition ${
                isLight
                  ? "border-[#0D0F14]/15 text-[#0D0F14]/75 hover:border-[#0D0F14]/35 hover:text-[#0D0F14]"
                  : "border-white/15 text-white/75 hover:border-white/35 hover:text-white"
              }`}
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
