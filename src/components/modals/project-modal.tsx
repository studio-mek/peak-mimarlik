"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useModal } from "@/context/modal-context";
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Maximize2,
  Share2,
  Check,
  Layers,
} from "lucide-react";

export function ProjectModal() {
  const { selectedProject, closeProject } = useModal();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const allImages = selectedProject
    ? Array.from(
        new Set([
          selectedProject.cover_image,
          ...(selectedProject.gallery || []),
        ])
      ).filter(Boolean)
    : [];

  const handlePrevImage = useCallback(() => {
    if (allImages.length === 0) return;
    setActiveImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  }, [allImages.length]);

  const handleNextImage = useCallback(() => {
    if (allImages.length === 0) return;
    setActiveImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  }, [allImages.length]);

  const handleShare = () => {
    if (typeof window !== "undefined" && selectedProject) {
      const shareUrl = new URL(window.location.href);
      shareUrl.searchParams.set("proje", selectedProject.slug);
      shareUrl.searchParams.delete("project");
      navigator.clipboard?.writeText(shareUrl.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      setActiveImageIndex(0);
    } else {
      document.body.style.overflow = "unset";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProject();
      if (e.key === "ArrowRight") handleNextImage();
      if (e.key === "ArrowLeft") handlePrevImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, closeProject, handleNextImage, handlePrevImage]);

  if (!selectedProject) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 lg:p-8 animate-fade-in"
    >
      {/* Backdrop */}
      <div
        onClick={closeProject}
        className="fixed inset-0 bg-peak-navy/85 backdrop-blur-sm transition-opacity"
      />

      {/* 2-Column Split Architectural Plate Viewer */}
      <div className="relative z-10 w-full max-w-6xl h-[92vh] bg-peak-card text-peak-blue border-2 border-peak-blue shadow-[10px_10px_0px_#c88a2e] overflow-hidden grid grid-cols-1 lg:grid-cols-12 animate-scale-in">
        {/* LEFT 7 COLS: Dark Exhibition Photography Stage */}
        <div className="lg:col-span-7 bg-peak-navy flex flex-col min-h-[280px] sm:min-h-[360px] lg:min-h-0 lg:border-r-2 border-peak-blue">
          <div className="relative flex-1 overflow-hidden">
            {allImages[activeImageIndex] ? (
              <Image
                src={allImages[activeImageIndex]}
                alt={`${selectedProject.title} - Görsel ${activeImageIndex + 1}`}
                fill
                priority
                className="object-cover transition-opacity duration-500"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-peak-paper/60 font-mono text-xs uppercase">
                Görsel bulunamadı
              </div>
            )}

            {/* Category Stamp Top-Left */}
            <div className="absolute top-4 left-4 bg-peak-blue/90 border border-peak-brass/80 text-peak-paper font-mono text-[10px] uppercase tracking-[0.22em] px-3 py-1 font-semibold">
              {selectedProject.category}
            </div>

            {/* Navigation Arrows & Counter */}
            {allImages.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 bg-peak-blue/85 hover:bg-peak-blue text-peak-paper border border-peak-brass/70 transition-all cursor-pointer"
                  aria-label="Önceki görsel"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 bg-peak-blue/85 hover:bg-peak-blue text-peak-paper border border-peak-brass/70 transition-all cursor-pointer"
                  aria-label="Sonraki görsel"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 right-4 px-3 py-1 bg-peak-blue/90 border border-peak-brass/70 text-peak-paper text-xs font-mono tracking-wider font-semibold">
                  {String(activeImageIndex + 1).padStart(2, "0")} /{" "}
                  {String(allImages.length).padStart(2, "0")}
                </div>
              </>
            )}
          </div>

          {/* Thumbnail Filmstrip */}
          {allImages.length > 1 && (
            <div className="flex items-center gap-2 px-4 py-3 bg-peak-blue border-t border-peak-brass/40 overflow-x-auto shrink-0">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-16 h-11 overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? "border-peak-brass opacity-100"
                      : "border-transparent opacity-50 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Küçük görsel ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT 5 COLS: Independently Scrollable Archival Project Dossier */}
        <div className="lg:col-span-5 flex flex-col min-h-0 bg-peak-card">
          {/* Action Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-peak-blue/20 bg-peak-surface shrink-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-peak-slate font-semibold">
              {selectedProject.location} • {selectedProject.year}
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="px-3 py-1.5 border border-peak-blue/25 text-peak-blue hover:bg-peak-blue hover:text-peak-paper transition-colors inline-flex items-center gap-1.5 font-mono text-xs font-semibold cursor-pointer"
                title="Proje Bağlantısını Kopyala"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-700 hidden sm:inline">Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Paylaş</span>
                  </>
                )}
              </button>

              <button
                onClick={closeProject}
                className="p-1.5 border border-peak-blue/25 text-peak-blue hover:bg-peak-blue hover:text-peak-paper transition-colors cursor-pointer"
                aria-label="Kapat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Dossier Body */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <h1
                id="project-modal-title"
                className="text-2xl sm:text-3xl font-display font-semibold text-peak-blue tracking-tight leading-tight"
              >
                {selectedProject.title}
              </h1>
              {selectedProject.summary && (
                <p className="text-sm sm:text-base text-peak-slate leading-relaxed border-l-2 border-peak-brass pl-4">
                  {selectedProject.summary}
                </p>
              )}
            </div>

            {/* 2x2 Architectural Title Block */}
            <div className="grid grid-cols-2 border border-peak-blue/25 bg-peak-surface/60">
              <div className="p-3.5 border-r border-b border-peak-border space-y-1">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-peak-slate font-semibold">
                  <MapPin className="w-3 h-3 text-peak-brass" />
                  <span>Konum</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-peak-blue">
                  {selectedProject.location || "-"}
                </p>
              </div>

              <div className="p-3.5 border-b border-peak-border space-y-1">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-peak-slate font-semibold">
                  <Calendar className="w-3 h-3 text-peak-brass" />
                  <span>Yıl</span>
                </div>
                <p className="text-xs sm:text-sm font-mono font-semibold text-peak-blue">
                  {selectedProject.year || "-"}
                </p>
              </div>

              <div className="p-3.5 border-r border-peak-border space-y-1">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-peak-slate font-semibold">
                  <Maximize2 className="w-3 h-3 text-peak-brass" />
                  <span>Alan</span>
                </div>
                <p className="text-xs sm:text-sm font-mono font-semibold text-peak-blue">
                  {selectedProject.area || "-"}
                </p>
              </div>

              <div className="p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-peak-slate font-semibold">
                  <Layers className="w-3 h-3 text-peak-brass" />
                  <span>Tipoloji</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-peak-blue">
                  {selectedProject.category || "-"}
                </p>
              </div>
            </div>

            {/* Narrative */}
            <div className="space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] font-semibold text-peak-brass">
                Mimari Yaklaşım & Tasarım Hikayesi
              </h3>
              <div className="text-peak-blue/90 leading-relaxed text-sm space-y-3.5">
                {(selectedProject.description || "").split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* Services */}
            {selectedProject.services && selectedProject.services.length > 0 && (
              <div className="space-y-2.5 pt-4 border-t border-peak-border">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] font-semibold text-peak-brass">
                  Verilen Hizmetler & Kapsam
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.services.map((svc, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 font-mono text-[11px] font-medium bg-peak-surface text-peak-blue border border-peak-blue/25"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="px-6 py-3.5 border-t border-peak-blue/20 bg-peak-surface flex items-center justify-between font-mono text-[11px] text-peak-slate shrink-0">
            <span>Peak Mimarlık Portfolyosu</span>
            <button
              onClick={closeProject}
              className="text-peak-blue hover:text-peak-brass underline underline-offset-4 uppercase tracking-[0.18em] font-semibold cursor-pointer"
            >
              Kapat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
