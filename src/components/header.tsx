"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { useModal } from "@/context/modal-context";
import { useSiteSettings } from "@/context/settings-context";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const { openAbout } = useModal();
  const { settings } = useSiteSettings();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isProjectsActive = pathname === "/projeler";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-neutral-200 py-4 shadow-sm"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Sol Taraf: Logo */}
        <Logo />

        {/* Sağ Taraf: Desktop Navigasyon */}
        <nav className="hidden md:flex items-center space-x-10">
          <Link
            href="/projeler"
            className={`text-sm uppercase tracking-[0.2em] font-bold transition-colors relative py-1 ${
              isProjectsActive
                ? "text-neutral-900 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-neutral-900"
                : "text-neutral-600 hover:text-neutral-900"
            }`}
          >
            {settings.nav_projects_label || "Projeler"}
          </Link>

          <button
            onClick={openAbout}
            type="button"
            className="text-sm uppercase tracking-[0.2em] font-bold text-neutral-600 hover:text-neutral-900 transition-colors py-1 group inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{settings.nav_about_label || "Hakkımızda"}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </nav>

        {/* Mobil Menü Butonu */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-neutral-900 hover:text-neutral-600 transition-colors cursor-pointer"
          aria-label="Menüyü aç/kapat"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobil Menü Açılır Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[73px] bg-white border-b border-neutral-200 p-8 shadow-2xl animate-fade-in flex flex-col space-y-6 text-neutral-900">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base uppercase tracking-[0.2em] font-bold text-neutral-700 hover:text-neutral-900 transition-colors"
          >
            Ana Sayfa
          </Link>
          <Link
            href="/projeler"
            onClick={() => setMobileMenuOpen(false)}
            className={`text-base uppercase tracking-[0.2em] font-bold transition-colors ${
              isProjectsActive ? "text-neutral-900 underline" : "text-neutral-700 hover:text-neutral-900"
            }`}
          >
            {settings.nav_projects_label || "Projeler"}
          </Link>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openAbout();
            }}
            className="text-left text-base uppercase tracking-[0.2em] font-bold text-neutral-700 hover:text-neutral-900 transition-colors flex items-center justify-between cursor-pointer"
          >
            <span>{settings.nav_about_label || "Hakkımızda"} & İletişim</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
