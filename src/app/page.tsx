"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useModal } from "@/context/modal-context";
import { useSiteSettings } from "@/context/settings-context";
import { getProjects } from "@/lib/data-service";
import { sanitizeHeroHtml } from "@/lib/sanitize-html";
import { Project } from "@/types";
import { ArrowUpRight, ArrowRight, MapPin } from "lucide-react";

export default function HomePage() {
  const { openProject, openAbout } = useModal();
  const { settings } = useSiteSettings();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    async function loadData() {
      try {
        const loadedProjects = await getProjects();
        setProjects(loadedProjects);
      } catch (e) {
        console.error("Error loading home page data", e);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const featuredProjects =
    projects.filter((p) => p.is_featured).slice(0, 3).length > 0
      ? projects.filter((p) => p.is_featured).slice(0, 3)
      : projects.slice(0, 3);

  const activeHeroProject = featuredProjects[heroIndex] || featuredProjects[0];

  return (
    <div className="space-y-24 sm:space-y-32 pb-24 text-peak-blue">
      {/* 1. SPLIT EXHIBITION HERO — IMMEDIATE VISUAL + INTERACTIVE PAFTA SELECTOR */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-4 sm:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 border-2 border-peak-blue bg-peak-card bg-pafta-grid">
          {/* Left 5 Cols: Typographic Column & Vertical Rhythm */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-10 lg:border-r-2 border-peak-blue">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-peak-blue/20 pb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-peak-slate">
                <span className="inline-flex items-center gap-2 font-semibold text-peak-blue">
                  <span className="w-2 h-2 bg-peak-brass" />
                  {settings.hero_badge || "Mimarlık & Tasarım Stüdyosu"}
                </span>
                <span>PAFTA // 01</span>
              </div>

              <h1
                className="text-3xl sm:text-4xl xl:text-[2.85rem] font-display font-medium tracking-tight text-peak-blue leading-[1.1] [&_b]:!text-peak-brass [&_b]:font-serif [&_b]:italic"
                dangerouslySetInnerHTML={{
                  __html: sanitizeHeroHtml(
                    settings.hero_title_html ||
                      "Yalın formlar, <br class='hidden sm:inline' /><b class='font-bold italic font-serif'>zamansız mekânlar</b> ve <br class='hidden sm:inline' />özgün mimari kimlik."
                  ),
                }}
              />

              {settings.hero_description && (
                <p className="text-sm sm:text-base text-peak-slate leading-relaxed border-l-2 border-peak-brass pl-4">
                  {settings.hero_description}
                </p>
              )}
            </div>

            {/* Bottom Actions + Compact Metrics Strip */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <Link
                  href="/projeler"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-peak-blue text-peak-paper font-mono font-semibold text-xs uppercase tracking-[0.2em] hover:bg-peak-navy transition-all shadow-[4px_4px_0px_#c88a2e] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#c88a2e] cursor-pointer"
                >
                  <span>{settings.hero_primary_btn_text || "Projeleri İncele"}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-peak-brass" />
                </Link>

                <button
                  onClick={openAbout}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border-2 border-peak-blue text-peak-blue font-mono font-semibold text-xs uppercase tracking-[0.18em] hover:bg-peak-blue hover:text-peak-paper transition-colors cursor-pointer bg-peak-card"
                >
                  <span>{settings.hero_secondary_btn_text || "Hakkımızda & İletişim"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-peak-brass" />
                </button>
              </div>

              <div className="grid grid-cols-3 border-t border-peak-blue/20 pt-4 gap-3 font-mono">
                <div>
                  <span className="block text-xl font-display font-bold text-peak-blue">
                    {settings.stat_1_number || "35+"}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-peak-slate">
                    {settings.stat_1_label || "Proje"}
                  </span>
                </div>
                <div className="border-l border-peak-border pl-3">
                  <span className="block text-xl font-display font-bold text-peak-blue">
                    {settings.stat_2_number || "10+"}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-peak-slate">
                    {settings.stat_2_label || "Yıl"}
                  </span>
                </div>
                <div className="border-l border-peak-border pl-3">
                  <span className="block text-xl font-display font-bold text-peak-brass">
                    {settings.stat_3_number || "100%"}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-peak-slate">
                    {settings.stat_3_label || "Özgün"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Interactive Full-Bleed Architectural Plate */}
          <div className="lg:col-span-7 flex flex-col bg-peak-navy border-t-2 lg:border-t-0 border-peak-blue">
            {isLoading || !activeHeroProject ? (
              <div className="flex-1 min-h-[360px] lg:min-h-[540px] bg-peak-surface animate-pulse" aria-busy="true" />
            ) : (
              <>
                <div
                  onClick={() => openProject(activeHeroProject)}
                  className="relative flex-1 min-h-[340px] sm:min-h-[440px] lg:min-h-[490px] overflow-hidden group cursor-pointer"
                >
                  <Image
                    src={activeHeroProject.cover_image}
                    alt={activeHeroProject.title}
                    fill
                    priority
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-peak-navy/90 via-peak-navy/15 to-transparent flex flex-col justify-between p-5 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="bg-peak-blue/90 border border-peak-brass/80 text-peak-paper font-mono text-[11px] uppercase tracking-[0.22em] px-3 py-1 font-semibold">
                        VİTRİN // 0{heroIndex + 1}
                      </span>
                      <span className="w-10 h-10 bg-peak-blue/90 border border-peak-brass/80 text-peak-paper flex items-center justify-center group-hover:bg-peak-brass group-hover:text-peak-blue transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="space-y-1.5 text-peak-paper max-w-xl">
                      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-peak-brass font-semibold">
                        {activeHeroProject.category} • {activeHeroProject.location} •{" "}
                        {activeHeroProject.year}
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight">
                        {activeHeroProject.title}
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Interactive Hero Project Switcher Strip */}
                {featuredProjects.length > 1 && (
                  <div className="grid grid-cols-3 divide-x divide-peak-paper/15 bg-peak-blue border-t border-peak-brass/60">
                    {featuredProjects.map((proj, idx) => {
                      const isActive = idx === heroIndex;
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => setHeroIndex(idx)}
                          className={`px-3 sm:px-4 py-3 text-left transition-colors cursor-pointer ${
                            isActive
                              ? "bg-peak-navy text-peak-paper border-t-2 border-t-peak-brass -mt-[1px]"
                              : "text-peak-paper/65 hover:text-peak-paper hover:bg-peak-navy/50"
                          }`}
                        >
                          <span className="block font-mono text-[10px] tracking-[0.2em] text-peak-brass">
                            0{idx + 1}
                          </span>
                          <span className="block text-xs font-display font-medium truncate mt-0.5">
                            {proj.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL DISCIPLINES STRIP (1960s 4-COLUMN MODULAR INDEX) */}
      {settings.services && settings.services.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="border-y-2 border-peak-blue bg-peak-surface/60">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-peak-blue/20">
              {settings.services.slice(0, 4).map((svc, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 space-y-2.5 hover:bg-peak-card transition-colors"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-peak-brass font-semibold block">
                    DİSİPLİN // 0{idx + 1}
                  </span>
                  <h3 className="font-display font-semibold text-base text-peak-blue leading-snug">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-peak-slate leading-relaxed line-clamp-3">
                    {svc.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. EDITORIAL ASYMMETRIC PROJECT SHOWCASE (SPREAD + STAGGERED PAIR) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-peak-blue pb-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-peak-brass font-semibold">
              SEÇKİ // {settings.featured_section_tag || "Seçili Çalışmalar"}
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-semibold tracking-tight text-peak-blue mt-1">
              {settings.featured_section_title || "Öne Çıkan Projeler"}
            </h2>
          </div>

          <Link
            href="/projeler"
            className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-peak-blue hover:text-peak-brass inline-flex items-center gap-2 transition-colors group border border-peak-blue px-4 py-2 bg-peak-card"
          >
            <span>
              {settings.featured_view_all_text || "Tüm Projeleri Gör"}
              {!isLoading ? ` (${projects.length})` : ""}
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-peak-brass group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-12 animate-pulse" aria-busy="true">
            <div className="h-[380px] bg-peak-surface border border-peak-border" />
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-5 h-[420px] bg-peak-surface" />
              <div className="md:col-span-6 md:col-start-7 h-[340px] bg-peak-surface md:mt-16" />
            </div>
          </div>
        ) : featuredProjects.length === 0 ? (
          <div className="py-16 text-center text-peak-slate font-mono text-xs uppercase tracking-widest border-2 border-dashed border-peak-border bg-peak-card">
            Henüz yayınlanmış proje bulunmuyor.
          </div>
        ) : (
          <div className="space-y-16 sm:space-y-24">
            {/* Plate 01: Full-Width Architectural Dossier Spread (Image 8 cols + Spec Sheet 4 cols) */}
            {featuredProjects[0] && (
              <article
                onClick={() => openProject(featuredProjects[0])}
                className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 border border-peak-blue/30 hover:border-peak-blue bg-peak-card transition-colors"
              >
                <div className="lg:col-span-8 p-3">
                  <div className="relative aspect-[16/10] overflow-hidden bg-peak-navy">
                    <Image
                      src={featuredProjects[0].cover_image}
                      alt={featuredProjects[0].title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 66vw"
                    />
                    <div className="absolute top-0 left-0 bg-peak-blue text-peak-paper px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.22em] border-r border-b border-peak-brass">
                      PAFTA 01
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between lg:border-l border-peak-blue/20 bg-peak-surface/40">
                  <div className="space-y-4">
                    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-peak-brass font-semibold">
                      {featuredProjects[0].category}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display font-semibold text-peak-blue group-hover:text-peak-brass transition-colors">
                      {featuredProjects[0].title}
                    </h3>
                    <p className="text-sm text-peak-slate leading-relaxed">
                      {featuredProjects[0].summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-6 mt-6 border-t border-peak-border">
                    <dl className="grid grid-cols-2 gap-3 font-mono text-xs">
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.18em] text-peak-slate">Konum</dt>
                        <dd className="font-semibold text-peak-blue mt-0.5">{featuredProjects[0].location}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.18em] text-peak-slate">Alan / Yıl</dt>
                        <dd className="font-semibold text-peak-blue mt-0.5">
                          {featuredProjects[0].area || "-"} • {featuredProjects[0].year}
                        </dd>
                      </div>
                    </dl>
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] font-semibold text-peak-blue group-hover:text-peak-brass transition-colors">
                      <span>Projeyi İncele</span>
                      <ArrowUpRight className="w-4 h-4 text-peak-brass" />
                    </span>
                  </div>
                </div>
              </article>
            )}

            {/* Plates 02 & 03: Staggered Asymmetric Pair with Intentional Breathing Void */}
            {featuredProjects.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Plate 02: Tall Portrait Left (5 cols) */}
                {featuredProjects[1] && (
                  <article
                    onClick={() => openProject(featuredProjects[1])}
                    className="md:col-span-5 group cursor-pointer bg-peak-card border border-peak-blue/25 hover:border-peak-blue transition-colors"
                  >
                    <div className="p-2.5 pb-0">
                      <div className="relative aspect-[4/5] overflow-hidden bg-peak-navy">
                        <Image
                          src={featuredProjects[1].cover_image}
                          alt={featuredProjects[1].title}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 42vw"
                        />
                        <div className="absolute top-0 left-0 bg-peak-blue text-peak-paper px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.22em] border-r border-b border-peak-brass">
                          PAFTA 02
                        </div>
                      </div>
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-peak-slate">
                        <span className="text-peak-brass font-semibold">{featuredProjects[1].category}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-peak-brass" />
                          {featuredProjects[1].location}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display font-semibold text-peak-blue group-hover:text-peak-brass transition-colors">
                        {featuredProjects[1].title}
                      </h3>
                      <p className="text-sm text-peak-slate line-clamp-2 leading-relaxed">
                        {featuredProjects[1].summary}
                      </p>
                    </div>
                  </article>
                )}

                {/* Plate 03: Wide Landscape Right, Offset Down with 1-Col Architectural Void */}
                {featuredProjects[2] && (
                  <article
                    onClick={() => openProject(featuredProjects[2])}
                    className="md:col-span-6 md:col-start-7 md:mt-20 group cursor-pointer bg-peak-card border border-peak-blue/25 hover:border-peak-blue transition-colors"
                  >
                    <div className="p-2.5 pb-0">
                      <div className="relative aspect-[16/10] overflow-hidden bg-peak-navy">
                        <Image
                          src={featuredProjects[2].cover_image}
                          alt={featuredProjects[2].title}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute top-0 left-0 bg-peak-blue text-peak-paper px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.22em] border-r border-b border-peak-brass">
                          PAFTA 03
                        </div>
                      </div>
                    </div>
                    <div className="p-5 sm:p-6 space-y-2">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-peak-slate">
                        <span className="text-peak-brass font-semibold">{featuredProjects[2].category}</span>
                        <span>
                          {featuredProjects[2].location} • {featuredProjects[2].year}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display font-semibold text-peak-blue group-hover:text-peak-brass transition-colors">
                        {featuredProjects[2].title}
                      </h3>
                      <p className="text-sm text-peak-slate line-clamp-2 leading-relaxed">
                        {featuredProjects[2].summary}
                      </p>
                    </div>
                  </article>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      {/* 4. SPLIT CUMHURIYET BLUE MANIFESTO SPREAD */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="bg-peak-blue border-2 border-peak-blue relative overflow-hidden text-peak-paper shadow-[8px_8px_0px_#c88a2e]">
          <span aria-hidden="true" className="absolute top-3 left-4 font-mono text-xs text-peak-brass/70">+</span>
          <span aria-hidden="true" className="absolute top-3 right-4 font-mono text-xs text-peak-brass/70">+</span>
          <span aria-hidden="true" className="absolute bottom-3 left-4 font-mono text-xs text-peak-brass/70">+</span>
          <span aria-hidden="true" className="absolute bottom-3 right-4 font-mono text-xs text-peak-brass/70">+</span>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 space-y-6 lg:border-r border-peak-paper/15">
              <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] font-semibold text-peak-brass">
                <span className="w-6 h-[2px] bg-peak-brass" />
                <span>MANİFESTO // {settings.manifesto_tag || "Mimarlık Yaklaşımı"}</span>
              </div>

              <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-display font-normal text-peak-paper leading-snug border-l-4 border-peak-brass pl-6">
                &ldquo;{settings.manifesto_quote || settings.philosophy}&rdquo;
              </blockquote>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-12 lg:p-16 flex flex-col justify-between gap-8 bg-peak-navy/40">
              <p className="text-sm sm:text-base text-peak-paper/80 leading-relaxed font-normal">
                {settings.manifesto_body || settings.about_description_p1}
              </p>

              <div className="space-y-4">
                <div className="h-[1px] bg-peak-paper/20" />
                <button
                  onClick={openAbout}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-peak-paper text-peak-blue font-mono font-semibold text-xs uppercase tracking-[0.2em] hover:bg-peak-brass hover:text-peak-paper transition-colors cursor-pointer"
                >
                  <span>{settings.manifesto_btn_text || "Hakkımızda & Ekibimiz"}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
