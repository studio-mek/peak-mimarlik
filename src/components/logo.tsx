"use client";

import React from "react";
import Link from "next/link";
import { useSiteSettings } from "@/context/settings-context";

interface LogoProps {
  className?: string;
  isDark?: boolean;
}

export function Logo({ className = "" }: LogoProps) {
  const { settings } = useSiteSettings();

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 tracking-tighter ${className}`}
    >
      {/* Geometric Cube Architectural Icon */}
      <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full transition-transform duration-500 group-hover:rotate-12"
        >
          {/* Outer isometric cube */}
          <path
            d="M16 3L28 10V22L16 29L4 22V10L16 3Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            className="text-neutral-900"
          />
          {/* Inner cube lines */}
          <path
            d="M16 3V16M16 16V29M16 16L28 10M16 16L4 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            className="text-neutral-900"
          />
          {/* Focal inner geometric cube */}
          <polygon
            points="16,10 22,13.5 22,20.5 16,24 10,20.5 10,13.5"
            className="fill-neutral-900/15 group-hover:fill-neutral-900/30 transition-colors"
          />
        </svg>
      </div>

      {/* Dynamic Brand Typography */}
      <div className="flex flex-col">
        <span className="font-bold text-lg sm:text-xl tracking-[0.2em] uppercase font-display leading-none text-neutral-900">
          {settings.brand_name_main || "ARCH"}
        </span>
        <span className="text-[10px] sm:text-[11px] tracking-[0.35em] text-neutral-600 uppercase leading-tight mt-0.5 font-bold">
          {settings.brand_name_sub || "PROJE"}
        </span>
      </div>
    </Link>
  );
}
