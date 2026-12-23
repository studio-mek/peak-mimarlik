"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "./logo";
import { useModal } from "@/context/modal-context";
import { useSiteSettings } from "@/context/settings-context";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const { openAbout } = useModal();
  const { settings } = useSiteSettings();

  return (
    <footer className="border-t border-neutral-200 bg-neutral-100 text-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-8">
          {/* Logo and brief intro */}
          <div className="md:col-span-5 space-y-4">
            <Logo />
            <p className="text-sm text-neutral-700 max-w-sm leading-relaxed mt-4 font-normal">
              {settings.footer_description || "Mekânın doğasını, ışık ve malzemenin yalın dengesiyle yeniden tanımlayan çağdaş mimarlık ve tasarım stüdyosu."}
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.25em] font-bold text-neutral-900">
              Menü
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link href="/" className="text-neutral-700 hover:text-neutral-900 transition-colors">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link href="/projeler" className="text-neutral-700 hover:text-neutral-900 transition-colors">
                  {settings.nav_projects_label || "Tüm Projeler"}
                </Link>
              </li>
              <li>
                <button
                  onClick={openAbout}
                  className="text-neutral-700 hover:text-neutral-900 transition-colors inline-flex items-center gap-1 group text-left cursor-pointer"
                >
                  <span>{settings.nav_about_label || "Hakkımızda"} & İletişim</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </li>
            </ul>
          </div>

          {/* Contact quick info */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.25em] font-bold text-neutral-900">
              İletişim
            </h4>
            <div className="space-y-2 text-sm text-neutral-700">
              <p>
                <a href={`mailto:${settings.contact_email}`} className="hover:text-neutral-900 underline font-medium">
                  {settings.contact_email}
                </a>
              </p>
              <p>
                <a href={`tel:${settings.contact_phone}`} className="hover:text-neutral-900 font-medium">
                  {settings.contact_phone}
                </a>
              </p>
              {(settings.instagram_url || settings.linkedin_url) && (
                <div className="flex items-center gap-4 pt-2">
                  {settings.instagram_url && (
                    <a
                      href={settings.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-wider font-semibold text-neutral-700 hover:text-neutral-900 transition-colors"
                    >
                      Instagram
                    </a>
                  )}
                  {settings.linkedin_url && (
                    <a
                      href={settings.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-wider font-semibold text-neutral-700 hover:text-neutral-900 transition-colors"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-neutral-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-600 font-medium">
          <p>© {new Date().getFullYear()} {settings.footer_copyright || "Arch Studio Mimarlık. Tüm hakları saklıdır."}</p>
          
          <div className="flex items-center gap-6">
            <button
              onClick={openAbout}
              className="hover:text-neutral-900 transition-colors cursor-pointer"
            >
              {settings.nav_about_label || "Hakkımızda"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
