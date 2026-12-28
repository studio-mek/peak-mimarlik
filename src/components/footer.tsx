"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "./logo";
import { useModal } from "@/context/modal-context";
import { useSiteSettings } from "@/context/settings-context";
import { sanitizeHref } from "@/lib/sanitize-html";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const { openAbout } = useModal();
  const { settings } = useSiteSettings();
  const instagramHref = sanitizeHref(settings.instagram_url);
  const linkedinHref = sanitizeHref(settings.linkedin_url);

  return (
    <footer className="border-t-2 border-peak-blue bg-peak-surface text-peak-blue transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-8">
          {/* Logo and brief intro */}
          <div className="md:col-span-5 space-y-5">
            <Logo />
            <p className="text-sm text-peak-slate max-w-sm leading-relaxed font-normal">
              {settings.footer_description ||
                "İstanbul merkezli bağımsız mimarlık ve iç mimarlık ofisi. Sade, kullanışlı ve bulunduğu yere yakışan yapılar tasarlıyoruz."}
            </p>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-peak-slate pt-1">
              <span className="w-2 h-2 bg-peak-brass" />
              <span>İSTANBUL • MİMARLIK & TASARIM</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-[0.25em] font-semibold text-peak-blue flex items-center gap-2">
              <span aria-hidden="true" className="text-peak-brass">01 /</span>
              <span>Menü</span>
            </h4>
            <ul className="space-y-3 text-sm font-medium border-l border-peak-border pl-4">
              <li>
                <Link
                  href="/"
                  className="text-peak-slate hover:text-peak-blue transition-colors"
                >
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link
                  href="/projeler"
                  className="text-peak-slate hover:text-peak-blue transition-colors"
                >
                  {settings.nav_projects_label || "Tüm Projeler"}
                </Link>
              </li>
              <li>
                <button
                  onClick={openAbout}
                  className="text-peak-slate hover:text-peak-blue transition-colors inline-flex items-center gap-1 group text-left cursor-pointer"
                >
                  <span>{settings.nav_about_label || "Hakkımızda"} & İletişim</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-peak-brass group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </li>
            </ul>
          </div>

          {/* Contact quick info */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-[0.25em] font-semibold text-peak-blue flex items-center gap-2">
              <span aria-hidden="true" className="text-peak-brass">02 /</span>
              <span>İletişim</span>
            </h4>
            <div className="space-y-2.5 text-sm text-peak-slate border-l border-peak-border pl-4">
              <p>
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="text-peak-blue hover:text-peak-brass underline decoration-peak-brass/60 underline-offset-4 font-medium transition-colors"
                >
                  {settings.contact_email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${settings.contact_phone}`}
                  className="hover:text-peak-blue font-mono text-xs font-medium tracking-wide transition-colors"
                >
                  {settings.contact_phone}
                </a>
              </p>
              {(instagramHref || linkedinHref) && (
                <div className="flex items-center gap-5 pt-2">
                  {instagramHref && (
                    <a
                      href={instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-peak-blue hover:text-peak-brass transition-colors"
                    >
                      Instagram ↗
                    </a>
                  )}
                  {linkedinHref && (
                    <a
                      href={linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-peak-blue hover:text-peak-brass transition-colors"
                    >
                      LinkedIn ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom archival stamp bar */}
        <div className="mt-14 pt-6 border-t border-peak-border flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-peak-slate">
          <p>
            © {new Date().getFullYear()}{" "}
            {settings.footer_copyright || "Peak Mimarlık. Tüm hakları saklıdır."}
          </p>

          <div className="flex items-center gap-6">
            <button
              onClick={openAbout}
              className="hover:text-peak-blue transition-colors cursor-pointer"
            >
              {settings.nav_about_label || "Hakkımızda"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
