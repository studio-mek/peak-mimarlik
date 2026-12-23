import React from "react";
import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6 bg-peak-card p-8 sm:p-10 border-2 border-peak-blue shadow-[6px_6px_0px_#c88a2e] text-peak-blue">
        <span className="font-mono text-4xl sm:text-5xl font-semibold text-peak-brass">
          404
        </span>

        <div className="space-y-2">
          <h1 className="text-xl font-display font-semibold text-peak-blue">
            Sayfa Bulunamadı
          </h1>
          <p className="text-xs text-peak-slate leading-relaxed">
            Aradığınız mimari proje veya sayfa taşınmış ya da mevcut olmayabilir.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-6 py-3 bg-peak-blue text-peak-paper font-mono text-xs uppercase tracking-[0.2em] font-semibold hover:bg-peak-navy transition-all flex items-center gap-2"
          >
            <Home className="w-3.5 h-3.5 text-peak-brass" />
            <span>Ana Sayfaya Dön</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
