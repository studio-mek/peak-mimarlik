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
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-t-[3px] border-t-peak-brass ${
        isScrolled
          ? "bg-peak-paper/95 backdrop-blur-md border-b border-peak-blue/20 py-3.5"
          : "bg-peak-paper/85 backdrop-blur-sm border-b border-peak-border/80 py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Sol Taraf: 1960s Mühür Logo */}
        <Logo />

        {/* Sağ Taraf: Desktop Navigasyon (Pafta İndeks Tarzı) */}
        <nav className="hidden md:flex items-center space-x-10">
          <Link
            href="/projeler"
            className={`text-xs uppercase tracking-[0.22em] font-semibold transition-colors relative py-1.5 inline-flex items-center gap-2 ${
              isProjectsActive
                ? "text-peak-blue after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-peak-brass"
                : "text-peak-slate hover:text-peak-blue"
            }`}
          >
            <span aria-hidden="true" className="font-mono text-[10px] text-peak-brass font-semibold">01</span>
            <span>{settings.nav_projects_label || "Projeler"}</span>
          </Link>

          <button
            onClick={openAbout}
            type="button"
            className="text-xs uppercase tracking-[0.22em] font-semibold text-peak-blue border border-peak-blue px-4 py-2 hover:bg-peak-blue hover:text-peak-paper transition-colors group inline-flex items-center gap-2 cursor-pointer"
          >
            <span aria-hidden="true" className="font-mono text-[10px] text-peak-brass group-hover:text-peak-brass font-semibold">
              02
            </span>
            <span>{settings.nav_about_label || "Hakkımızda"}</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </nav>

        {/* Mobil Menü Butonu */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 border border-peak-blue/30 text-peak-blue hover:bg-peak-surface transition-colors cursor-pointer"
          aria-label="Menüyü aç/kapat"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobil Menü Açılır Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[76px] bg-peak-paper border-b-2 border-peak-blue p-8 shadow-xl animate-fade-in flex flex-col space-y-6 text-peak-blue">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm uppercase tracking-[0.2em] font-semibold text-peak-slate hover:text-peak-blue transition-colors flex items-center gap-3"
          >
            <span className="font-mono text-xs text-peak-brass">00</span>
            <span>Ana Sayfa</span>
          </Link>
          <Link
            href="/projeler"
            onClick={() => setMobileMenuOpen(false)}
            className={`text-sm uppercase tracking-[0.2em] font-semibold transition-colors flex items-center gap-3 ${
              isProjectsActive
                ? "text-peak-blue underline decoration-peak-brass decoration-2 underline-offset-4"
                : "text-peak-slate hover:text-peak-blue"
            }`}
          >
            <span className="font-mono text-xs text-peak-brass">01</span>
            <span>{settings.nav_projects_label || "Projeler"}</span>
          </Link>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openAbout();
            }}
            className="text-left text-sm uppercase tracking-[0.2em] font-semibold text-peak-blue hover:text-peak-navy transition-colors flex items-center justify-between pt-3 border-t border-peak-border cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <span className="font-mono text-xs text-peak-brass">02</span>
              <span>{settings.nav_about_label || "Hakkımızda"} & İletişim</span>
            </span>
            <ArrowUpRight className="w-4 h-4 text-peak-brass" />
          </button>
        </div>
      )}
    </header>
  );
}
