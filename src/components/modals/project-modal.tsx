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
  Layers
} from "lucide-react";

export function ProjectModal() {
  const { selectedProject, closeProject } = useModal();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  // Gather all images (cover_image + gallery)
  const allImages = selectedProject
    ? Array.from(
        new Set([
          selectedProject.cover_image,
          ...(selectedProject.gallery || [])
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 animate-fade-in"
    >
      {/* Backdrop */}
      <div
        onClick={closeProject}
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity"
      />

      {/* Solid Opaque White Modal Container with high contrast */}
      <div className="relative w-full max-w-5xl max-h-[92vh] bg-white text-neutral-900 rounded-2xl border border-neutral-200 shadow-2xl overflow-hidden flex flex-col z-10 animate-scale-in">
        {/* Top Floating Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-white sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest bg-neutral-900 text-white">
              {selectedProject.category}
            </span>
            <span className="text-xs font-semibold text-neutral-600 hidden sm:inline">
              {selectedProject.location} • {selectedProject.year}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-full text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
              title="Proje Bağlantısını Kopyala"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-600" />
                  <span className="text-green-600 hidden sm:inline">Kopyalandı</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Paylaş</span>
                </>
              )}
            </button>

            <button
              onClick={closeProject}
              className="p-2 rounded-full text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-white">
          {/* Main Hero Gallery Showcase */}
          <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-neutral-950 overflow-hidden group">
            {allImages[activeImageIndex] ? (
              <Image
                src={allImages[activeImageIndex]}
                alt={`${selectedProject.title} - Görsel ${activeImageIndex + 1}`}
                fill
                priority
                className="object-cover transition-opacity duration-500"
                sizes="(max-width: 1280px) 100vw, 1200px"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-neutral-400">
                Görsel bulunamadı
              </div>
            )}

            {/* Gallery Navigation Arrows */}
            {allImages.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-sm transition-all opacity-80 hover:opacity-100 cursor-pointer"
                  aria-label="Önceki görsel"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-sm transition-all opacity-80 hover:opacity-100 cursor-pointer"
                  aria-label="Sonraki görsel"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Image counter indicator */}
                <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-xs font-mono tracking-wider font-semibold">
                  {activeImageIndex + 1} / {allImages.length}
                </div>
              </>
            )}
          </div>

          {/* Thumbnail Strip (if multiple images) */}
          {allImages.length > 1 && (
            <div className="flex items-center gap-2 px-6 py-3 bg-neutral-100 border-b border-neutral-200 overflow-x-auto">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? "border-neutral-900 scale-105 shadow-md"
                      : "border-transparent opacity-60 hover:opacity-100"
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

          {/* Project Details Body */}
          <div className="p-6 sm:p-10 space-y-8 bg-white">
            {/* Title & Summary */}
            <div className="space-y-3">
              <h1 id="project-modal-title" className="text-2xl sm:text-4xl font-display font-semibold text-neutral-900 tracking-tight">
                {selectedProject.title}
              </h1>
              {selectedProject.summary && (
                <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
                  {selectedProject.summary}
                </p>
              )}
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl bg-neutral-50 border border-neutral-200">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-neutral-500 font-bold">
                  <MapPin className="w-3.5 h-3.5 text-neutral-900" />
                  <span>Konum</span>
                </div>
                <p className="text-sm font-bold text-neutral-900">{selectedProject.location || "-"}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-neutral-500 font-bold">
                  <Calendar className="w-3.5 h-3.5 text-neutral-900" />
                  <span>Yıl</span>
                </div>
                <p className="text-sm font-bold text-neutral-900">{selectedProject.year || "-"}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-neutral-500 font-bold">
                  <Maximize2 className="w-3.5 h-3.5 text-neutral-900" />
                  <span>Alan</span>
                </div>
                <p className="text-sm font-bold text-neutral-900">{selectedProject.area || "-"}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-neutral-500 font-bold">
                  <Layers className="w-3.5 h-3.5 text-neutral-900" />
                  <span>Tipoloji</span>
                </div>
                <p className="text-sm font-bold text-neutral-900">{selectedProject.category || "-"}</p>
              </div>
            </div>

            {/* Architectural Narrative Description */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-900">
                Mimari Yaklaşım & Tasarım Hikayesi
              </h3>
              <div className="text-neutral-800 leading-relaxed text-sm sm:text-base space-y-4">
                {(selectedProject.description || "").split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* Services / Scope */}
            {selectedProject.services && selectedProject.services.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-neutral-200">
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-900">
                  Verilen Hizmetler & Kapsam
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.services.map((svc, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-neutral-100 text-neutral-900 border border-neutral-300"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:px-10 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between text-xs text-neutral-600">
          <span>Arch Studio Portfolyosu</span>
          <button
            onClick={closeProject}
            className="hover:text-neutral-900 underline uppercase tracking-wider font-semibold cursor-pointer"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
