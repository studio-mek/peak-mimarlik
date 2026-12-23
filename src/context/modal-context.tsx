"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Project } from "@/types";
import { getProjects } from "@/lib/data-service";

interface ModalContextType {
  isAboutOpen: boolean;
  openAbout: () => void;
  closeAbout: () => void;
  selectedProject: Project | null;
  openProject: (project: Project) => void;
  closeProject: () => void;
  openProjectBySlug: (slug: string) => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openAbout = () => {
    setSelectedProject(null);
    setIsAboutOpen(true);
  };

  const closeAbout = () => {
    setIsAboutOpen(false);
  };

  const openProject = (project: Project) => {
    setIsAboutOpen(false);
    setSelectedProject(project);
    // Update URL without full refresh for deep linking
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("proje", project.slug);
      url.searchParams.delete("project");
      window.history.pushState({}, "", url.toString());
    }
  };

  const closeProject = () => {
    setSelectedProject(null);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("proje");
      url.searchParams.delete("project");
      window.history.pushState({}, "", url.toString());
    }
  };

  const openProjectBySlug = async (slug: string) => {
    const projects = await getProjects();
    const found = projects.find((p) => p.slug === slug);
    if (found) {
      openProject(found);
    }
  };

  // Handle URL params on initial page load (e.g. ?proje=villa-monolit or ?about=true)
  useEffect(() => {
    const checkParams = async () => {
      if (typeof window === "undefined") return;
      const params = new URLSearchParams(window.location.search);
      const projectSlug = params.get("proje") || params.get("project");
      const aboutParam = params.get("about");

      if (aboutParam === "true") {
        setIsAboutOpen(true);
      } else if (projectSlug) {
        const projects = await getProjects();
        const found = projects.find((p) => p.slug === projectSlug);
        if (found) {
          setSelectedProject(found);
        }
      }
    };

    checkParams();

    // Listen to popstate (back/forward browser buttons)
    const handlePopState = async () => {
      const params = new URLSearchParams(window.location.search);
      const projectSlug = params.get("proje") || params.get("project");
      const aboutParam = params.get("about");

      if (!projectSlug) {
        setSelectedProject(null);
      } else {
        const projects = await getProjects();
        const found = projects.find((p) => p.slug === projectSlug);
        setSelectedProject(found || null);
      }
      if (!aboutParam) setIsAboutOpen(false);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return (
    <ModalContext.Provider
      value={{
        isAboutOpen,
        openAbout,
        closeAbout,
        selectedProject,
        openProject,
        closeProject,
        openProjectBySlug,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}
