"use client";

import { useEffect, useState } from "react";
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
}

export default function BusinessModal({
  business,
  onClose,
}: BusinessModalProps) {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!business) return;
    const initial: Record<string, boolean> = {};
    for (const doc of business.documents) {
      initial[doc.id] = doc.status === "ok";
    }
    setCheckedIds(initial);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [business, onClose]);

  if (!business) return null;

  const validatedCount = business.documents.filter(
    (doc) => checkedIds[doc.id]
  ).length;
  const allValidated = validatedCount === business.documents.length;

  const toggleDoc = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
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
        className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-3xl border bg-[#0A0D14] shadow-2xl"
        style={{
          borderColor: business.accentHex,
          boxShadow: `0 32px 90px -20px ${business.glowRgba}`,
        }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-xs text-white/85">
              {business.indexLabel}
            </span>
            <span className="font-mono text-xs tracking-[0.2em] text-white/60 uppercase">
              {business.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar ficha do projeto"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-white/35 hover:text-white"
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
            <p className="text-sm leading-relaxed text-white/80 sm:text-base">
              {business.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {business.metadata.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/75"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Documents & Validation Checklist */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-white/70" />
                <h4 className="font-mono text-xs tracking-[0.18em] text-white/85 uppercase">
                  Governança & Dados da Operação
                </h4>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                  allValidated
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-amber-500/15 text-amber-300"
                }`}
              >
                {validatedCount}/{business.documents.length} conferidos
              </span>
            </div>

            <ul className="mt-4 divide-y divide-white/8">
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
                        <p className="font-mono text-[11px] tracking-wider text-white/50 uppercase">
                          {doc.label}
                        </p>
                        <p className="truncate text-sm text-white/90">
                          {doc.value}
                        </p>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[11px] ${
                          checked
                            ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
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
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <a
              href={business.primaryActionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#05060A] transition hover:bg-white/90"
            >
              {business.primaryActionLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-mono tracking-wider text-white/75 uppercase transition hover:border-white/35 hover:text-white"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
