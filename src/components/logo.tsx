"use client";

import React from "react";
import Link from "next/link";
import { useSiteSettings } from "@/context/settings-context";

interface LogoProps {
  className?: string;
  isDark?: boolean;
}

export function Logo({ className = "", isDark = false }: LogoProps) {
  const { settings } = useSiteSettings();

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3.5 tracking-tighter ${className}`}
    >
      {/* Peak Mimarlık 1960s Monolithic Square Seal (Hidden P·E·A·K) */}
      <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="w-full h-full transition-transform duration-300 group-hover:-translate-y-0.5"
        >
          {/* P */}
          <path
            d="M10 88 V34 L28 24 V60 H19 V88 Z M18.5 37 V49 H22.5 V35 Z"
            fillRule="evenodd"
            className={isDark ? "fill-peak-paper" : "fill-peak-blue"}
          />
          {/* E */}
          <path
            d="M30.5 88 V22.5 L48.5 12.5 V23 L38.5 28.5 V46 H48 V55 H38.5 V78 H48.5 V88 Z"
            className={isDark ? "fill-peak-paper" : "fill-peak-blue"}
          />
          {/* A (Central Peak) */}
          <path
            d="M51 88 V12.5 L69 22.5 V88 H60.5 V65 H59.5 V88 Z M58 31 V55 H62 V33 Z"
            fillRule="evenodd"
            className={isDark ? "fill-peak-paper" : "fill-peak-blue"}
          />
          {/* K */}
          <path
            d="M71.5 88 V24 L89.5 34 L79.5 55 L89.5 88 H80.5 L76.5 69 V88 Z"
            className={isDark ? "fill-peak-paper" : "fill-peak-blue"}
          />
          {/* Brass Peak Roofline */}
          <path
            d="M10 29 L50 7 L90 29"
            stroke="currentColor"
            strokeWidth="3.8"
            strokeLinejoin="miter"
            className="text-peak-brass transition-colors duration-300"
          />
        </svg>
      </div>

      {/* Dynamic Brand Typography */}
      <div className="flex flex-col border-l border-peak-border pl-3">
        <span
          className={`font-bold text-lg sm:text-xl tracking-[0.22em] uppercase font-display leading-none ${
            isDark ? "text-peak-paper" : "text-peak-blue"
          }`}
        >
          {settings.brand_name_main || "PEAK"}
        </span>
        <span
          className={`text-[10px] sm:text-[11px] font-mono tracking-[0.34em] uppercase leading-tight mt-1 font-semibold ${
            isDark ? "text-peak-brass" : "text-peak-slate"
          }`}
        >
          {settings.brand_name_sub || "MİMARLIK"}
        </span>
      </div>
    </Link>
  );
}
