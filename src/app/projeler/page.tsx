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

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8 sm:py-14 space-y-12 sm:space-y-16 pb-28 text-neutral-900">
      {/* Page Title & Category Filters */}
      <div className="space-y-6">
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-600 font-bold">
            {settings.projects_page_tag || "Arch Studio Portfolyosu"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-semibold tracking-tight text-neutral-900 mt-1">
            {settings.projects_page_title || "Projeler"}
          </h1>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-neutral-300">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-neutral-900 text-white shadow-md"
                  : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 bg-white border border-neutral-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Vertical Feed (Alt Alta Tek Görsel ve Başlık ile Sıralı) */}
      <div className="space-y-16 sm:space-y-24">
        {isLoading ? (
          <div className="space-y-16 sm:space-y-24" aria-busy="true">
            {[0, 1].map((idx) => (
              <div key={idx} className="space-y-4 animate-pulse">
                <div className="aspect-[16/10] sm:aspect-[21/9] w-full rounded-2xl sm:rounded-3xl bg-neutral-200" />
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-1 border-b border-neutral-200 pb-6">
                  <div className="space-y-2 w-full max-w-xl">
                    <div className="h-7 w-1/2 rounded bg-neutral-200" />
                    <div className="h-4 w-3/4 rounded bg-neutral-100" />
                  </div>
                  <div className="h-4 w-28 rounded bg-neutral-200" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-20 text-center text-neutral-500 font-medium">
            Bu kategoride henüz proje bulunmuyor.
          </div>
        ) : (
          filteredProjects.map((project, index) => (
            <article
              key={project.id}
              onClick={() => openProject(project)}
              className="group cursor-pointer space-y-4"
            >
              {/* Single Hero Visual for the project */}
              <div className="relative aspect-[16/10] sm:aspect-[21/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-200 shadow-md">
                <Image
                  src={project.cover_image}
                  alt={project.title}
                  fill
                  priority={index < 2}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 1280px) 100vw, 1200px"
                />

                {/* Gradient overlay & hover badge */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-6 sm:p-10">
                  <div className="flex justify-between items-start">
                    <span className="px-3.5 py-1 rounded-full text-[11px] uppercase tracking-widest font-bold bg-black/60 text-white backdrop-blur-md border border-white/20">
                      {project.category}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                      <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                    </span>
                  </div>

                  <div className="text-white space-y-1 max-w-2xl">
                    <div className="text-xs tracking-widest uppercase text-white font-bold flex items-center gap-3">
                      <span>{project.location}</span>
                      <span>•</span>
                      <span>{project.year}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Title, Short Summary & Specs */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-1 border-b border-neutral-200 pb-6">
                <div className="space-y-1 max-w-3xl">
                  <h2 className="text-2xl sm:text-3xl font-display font-semibold text-neutral-900 group-hover:text-neutral-600 transition-colors">
                    {project.title}
                  </h2>
                  {project.summary && (
                    <p className="text-sm sm:text-base text-neutral-700 font-normal leading-relaxed">
                      {project.summary}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-4 text-xs font-mono text-neutral-600 shrink-0 mt-2 sm:mt-0 font-semibold">
                  {project.area && <span>{project.area}</span>}
                  <span className="uppercase text-[11px] font-bold text-neutral-900 tracking-widest group-hover:underline">
                    Detayları Gör →
                  </span>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
