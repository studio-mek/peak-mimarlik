"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useModal } from "@/context/modal-context";
import { useSiteSettings } from "@/context/settings-context";
import { getProjects } from "@/lib/data-service";
import { sanitizeHeroHtml } from "@/lib/sanitize-html";
import { Project } from "@/types";
import { ArrowUpRight, ArrowRight, Sparkles, MapPin } from "lucide-react";

export default function HomePage() {
  const { openProject, openAbout } = useModal();
  const { settings } = useSiteSettings();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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

  // Filter featured projects, or pick the first 3
  const featuredProjects = projects.filter((p) => p.is_featured).slice(0, 3).length > 0
    ? projects.filter((p) => p.is_featured).slice(0, 3)
    : projects.slice(0, 3);

  return (
    <div className="space-y-24 sm:space-y-36 pb-20 text-neutral-900">
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-6 sm:pt-12">
        <div className="max-w-4xl space-y-6">
          {/* Dynamic Hero Badge */}
          {settings.hero_badge && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 text-xs font-semibold uppercase tracking-widest text-neutral-700 border border-neutral-300">
              <span className="w-2 h-2 rounded-full bg-neutral-900" />
              <span>{settings.hero_badge}</span>
            </div>
          )}

          {/* Dynamic Hero Title with Sanitized HTML Support */}
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-display font-light tracking-tight text-neutral-900 leading-[1.1]"
            dangerouslySetInnerHTML={{
              __html: sanitizeHeroHtml(
                settings.hero_title_html ||
                  "Yalın formlar, <br class='hidden sm:inline' /><b class='font-bold italic font-serif text-black'>zamansız mekânlar</b> ve <br class='hidden sm:inline' />özgün mimari kimlik."
              ),
            }}
          />

          {/* Dynamic Hero Description */}
          {settings.hero_description && (
            <p className="text-lg sm:text-xl text-neutral-700 font-normal max-w-2xl leading-relaxed pt-2">
              {settings.hero_description}
            </p>
          )}

          {/* Dynamic Hero Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href="/projeler"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-neutral-900 text-white font-semibold text-xs uppercase tracking-widest rounded-full hover:bg-black active:scale-95 transition-all shadow-md cursor-pointer"
            >
              <span>{settings.hero_primary_btn_text || "Projeleri İncele"}</span>
              <ArrowRight className="w-3.5 h-3.5 text-white" />
            </Link>

            <button
              onClick={openAbout}
              className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-neutral-300 text-neutral-900 font-bold text-xs uppercase tracking-widest rounded-full hover:bg-neutral-100 active:scale-95 transition-all cursor-pointer bg-white"
            >
              <span>{settings.hero_secondary_btn_text || "Hakkımızda & İletişim"}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-900" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PROJECTS SHOWCASE (HERO VISUALS) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-300 pb-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-600 font-bold">
              {settings.featured_section_tag || "Seçili Çalışmalar"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-neutral-900 mt-1">
              {settings.featured_section_title || "Öne Çıkan Projeler"}
            </h2>
          </div>

          <Link
            href="/projeler"
            className="text-xs uppercase tracking-widest font-bold text-neutral-800 hover:text-black inline-flex items-center gap-1.5 transition-colors group"
          >
            <span>
              {settings.featured_view_all_text || "Tüm Projeleri Gör"}
              {!isLoading ? ` (${projects.length})` : ""}
            </span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Featured Projects Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10" aria-busy="true">
            <div className="lg:col-span-7 space-y-4 animate-pulse">
              <div className="aspect-[16/11] rounded-2xl bg-neutral-200" />
              <div className="h-4 w-32 rounded bg-neutral-200" />
              <div className="h-7 w-2/3 rounded bg-neutral-200" />
              <div className="h-4 w-full rounded bg-neutral-100" />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-between gap-8 sm:gap-10 animate-pulse">
              {[0, 1].map((idx) => (
                <div key={idx} className="space-y-3">
                  <div className="aspect-[16/10] rounded-2xl bg-neutral-200" />
                  <div className="h-4 w-24 rounded bg-neutral-200" />
                  <div className="h-6 w-1/2 rounded bg-neutral-200" />
                </div>
              ))}
            </div>
          </div>
        ) : featuredProjects.length === 0 ? (
          <div className="py-16 text-center text-neutral-500 font-medium border border-dashed border-neutral-300 rounded-2xl">
            Henüz yayınlanmış proje bulunmuyor.
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Main Large Hero Featured Project (7 cols) */}
          {featuredProjects[0] && (
            <div
              onClick={() => openProject(featuredProjects[0])}
              className="lg:col-span-7 group cursor-pointer space-y-4"
            >
              <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-200 shadow-md">
                <Image
                  src={featuredProjects[0].cover_image}
                  alt={featuredProjects[0].title}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 sm:p-8">
                  <span className="inline-flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                    <span>Detayları İncele</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs text-neutral-600 font-bold uppercase tracking-widest">
                  <span className="bg-neutral-100 px-2.5 py-0.5 rounded-full border border-neutral-300 text-neutral-800">
                    {featuredProjects[0].category}
                  </span>
                  <span className="flex items-center gap-1 text-neutral-600">
                    <MapPin className="w-3.5 h-3.5 text-neutral-900" />
                    {featuredProjects[0].location}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-semibold text-neutral-900 group-hover:text-neutral-600 transition-colors pt-1">
                  {featuredProjects[0].title}
                </h3>
                <p className="text-sm text-neutral-700 font-normal line-clamp-2 pt-0.5 leading-relaxed">
                  {featuredProjects[0].summary}
                </p>
              </div>
            </div>
          )}

          {/* Secondary Stacked Featured Projects (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 sm:gap-10">
            {featuredProjects.slice(1, 3).map((proj) => (
              <div
                key={proj.id}
                onClick={() => openProject(proj)}
                className="group cursor-pointer space-y-3"
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-200 shadow-md">
                  <Image
                    src={proj.cover_image}
                    alt={proj.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <span className="inline-flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
                      <span>İncele</span>
                      <ArrowUpRight className="w-3 h-3 text-white" />
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-neutral-600">
                    <span className="bg-neutral-100 px-2 py-0.5 rounded-full border border-neutral-300 text-neutral-800">
                      {proj.category}
                    </span>
                    <span>{proj.year}</span>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-neutral-900 group-hover:text-neutral-600 transition-colors pt-0.5">
                    {proj.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}
      </section>

      {/* 3. STUDIO MANIFESTO & PHILOSOPHY BANNER */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="rounded-3xl bg-neutral-100 border border-neutral-300 p-8 sm:p-14 lg:p-20 relative overflow-hidden shadow-sm text-neutral-900">
          <div className="max-w-3xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-bold text-neutral-700">
              <Sparkles className="w-4 h-4 text-neutral-900" />
              <span>{settings.manifesto_tag || "Mimarlık Yaklaşımı"}</span>
            </div>

            <blockquote className="text-2xl sm:text-4xl font-display font-normal text-neutral-900 leading-snug">
              &ldquo;{settings.manifesto_quote || settings.philosophy}&rdquo;
            </blockquote>

            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-normal">
              {settings.manifesto_body || settings.about_description_p1}
            </p>

            <div className="pt-4">
              <button
                onClick={openAbout}
                className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 text-white font-bold text-xs uppercase tracking-widest rounded-full hover:bg-black active:scale-95 transition-all cursor-pointer shadow-md"
              >
                <span>{settings.manifesto_btn_text || "Hakkımızda & Ekibimiz"}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
