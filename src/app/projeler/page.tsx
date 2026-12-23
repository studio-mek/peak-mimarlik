"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useModal } from "@/context/modal-context";
import { useSiteSettings } from "@/context/settings-context";
import { getProjects } from "@/lib/data-service";
import { Project, ProjectCategory } from "@/types";
import { ArrowUpRight } from "lucide-react";

const CATEGORIES: ProjectCategory[] = [
  "Tümü",
  "Konut",
  "Ticari",
  "İç Mimari",
  "Villa",
  "Kültürel & Kamusal",
];

// Asymmetric 1960s Exhibition Grid rhythm:
// Alternates 1 large dominant plate + 2 smaller staggered plates with intentional architectural whitespace voids.
function getExhibitionSlotClasses(index: number): { card: string; aspect: string; isLarge: boolean } {
  const slot = index % 6;
  switch (slot) {
    case 0:
      // Row 1 Left: Large showcase (7 cols)
      return {
        card: "md:col-span-7",
        aspect: "aspect-[16/11]",
        isLarge: true,
      };
    case 1:
      // Row 1 Right: Smaller companion with 1-col architectural void & downward stagger
      return {
        card: "md:col-span-4 md:col-start-9 md:mt-16",
        aspect: "aspect-[4/3]",
        isLarge: false,
      };
    case 2:
      // Row 2 Left: Smaller vertical portrait plate
      return {
        card: "md:col-span-4 md:mt-2",
        aspect: "aspect-[4/5]",
        isLarge: false,
      };
    case 3:
      // Row 2 Right: Large horizontal showcase with 1-col void
      return {
        card: "md:col-span-7 md:col-start-6 md:mt-10",
        aspect: "aspect-[16/10]",
        isLarge: true,
      };
    case 4:
      // Row 3 Left: Medium-small plate
      return {
        card: "md:col-span-5 md:mt-4",
        aspect: "aspect-[4/3]",
        isLarge: false,
      };
    default:
      // Row 3 Right: Medium-small plate with 2-col breathing space & stagger
      return {
        card: "md:col-span-5 md:col-start-8 md:mt-20",
        aspect: "aspect-[16/11]",
        isLarge: false,
      };
  }
}

export default function ProjectsPage() {
  const { openProject } = useModal();
  const { settings } = useSiteSettings();
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("Tümü");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const filteredProjects =
    activeCategory === "Tümü"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const countForCategory = (cat: ProjectCategory) =>
    cat === "Tümü" ? projects.length : projects.filter((p) => p.category === cat).length;

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8 sm:py-12 space-y-12 sm:space-y-16 pb-28 text-peak-blue">
      {/* Page Title & Architectural Category Index */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-peak-blue pb-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-peak-brass font-semibold">
              SERGİ ARŞİVİ // {settings.projects_page_tag || "Peak Mimarlık Portfolyosu"}
            </span>
            <h1 className="text-3xl sm:text-5xl font-display font-semibold tracking-tight text-peak-blue mt-1">
              {settings.projects_page_title || "Projeler"}
            </h1>
          </div>
          {!isLoading && (
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-peak-slate bg-peak-card border border-peak-blue/25 px-3.5 py-1.5 self-start sm:self-auto">
              TOPLAM {String(filteredProjects.length).padStart(2, "0")} PAFTA
            </span>
          )}
        </div>

        {/* Sharp Architectural Category Filter Bar with Counts */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const count = countForCategory(cat);
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] font-semibold whitespace-nowrap transition-all cursor-pointer border inline-flex items-center gap-2 ${
                  isActive
                    ? "bg-peak-blue text-peak-paper border-peak-blue shadow-[3px_3px_0px_#c88a2e]"
                    : "text-peak-slate hover:text-peak-blue hover:border-peak-blue bg-peak-card border-peak-border"
                }`}
              >
                <span>{cat}</span>
                {!isLoading && (
                  <span className={`text-[10px] ${isActive ? "text-peak-brass" : "text-peak-slate/70"}`}>
                    ({count})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Exhibition Grid (1 Large + 2 Smaller Staggered with Whitespace Voids) */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 animate-pulse" aria-busy="true">
          <div className="md:col-span-7 aspect-[16/11] bg-peak-surface border border-peak-border" />
          <div className="md:col-span-4 md:col-start-9 md:mt-16 aspect-[4/3] bg-peak-surface border border-peak-border" />
          <div className="md:col-span-4 aspect-[4/5] bg-peak-surface border border-peak-border" />
          <div className="md:col-span-7 md:col-start-6 md:mt-10 aspect-[16/10] bg-peak-surface border border-peak-border" />
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="py-20 text-center text-peak-slate font-mono text-xs uppercase tracking-widest border-2 border-dashed border-peak-border bg-peak-card">
          Bu kategoride henüz proje bulunmuyor.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-y-16 md:gap-x-6 lg:gap-x-8 items-start">
          {filteredProjects.map((project, index) => {
            const slot = getExhibitionSlotClasses(index);
            return (
              <article
                key={project.id}
                onClick={() => openProject(project)}
                className={`${slot.card} group cursor-pointer bg-peak-card border border-peak-blue/25 hover:border-peak-blue transition-colors`}
              >
                {/* Framed Architectural Plate */}
                <div className="p-2.5 pb-0">
                  <div className={`relative ${slot.aspect} w-full overflow-hidden bg-peak-navy`}>
                    <Image
                      src={project.cover_image}
                      alt={project.title}
                      fill
                      priority={index < 2}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes={slot.isLarge ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 38vw"}
                    />

                    {/* Top Index Stamp & Action */}
                    <div className="absolute inset-0 bg-gradient-to-t from-peak-navy/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
                      <div className="flex justify-between items-start">
                        <span className="px-2.5 py-1 bg-peak-blue text-peak-brass border border-peak-brass/80 font-mono text-[10px] font-semibold tracking-[0.22em]">
                          NO. {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="w-8 h-8 bg-peak-blue/90 border border-peak-brass/80 flex items-center justify-center text-peak-paper group-hover:bg-peak-brass group-hover:text-peak-blue transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-peak-paper font-semibold flex items-center gap-2">
                        <span>{project.location}</span>
                        <span className="text-peak-brass">/</span>
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specification Caption */}
                <div className="p-4 sm:p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-peak-brass font-semibold">{project.category}</span>
                    {project.area && (
                      <span className="text-peak-slate bg-peak-surface border border-peak-border px-2 py-0.5">
                        {project.area}
                      </span>
                    )}
                  </div>

                  <h2
                    className={`${
                      slot.isLarge ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                    } font-display font-semibold text-peak-blue group-hover:text-peak-brass transition-colors leading-snug`}
                  >
                    {project.title}
                  </h2>

                  {project.summary && (
                    <p
                      className={`text-sm text-peak-slate leading-relaxed ${
                        slot.isLarge ? "line-clamp-3" : "line-clamp-2"
                      }`}
                    >
                      {project.summary}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
