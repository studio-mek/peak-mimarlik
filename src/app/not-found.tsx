import React from "react";
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6 bg-white p-8 sm:p-10 rounded-2xl border border-neutral-200 shadow-sm text-neutral-900">
        <span className="text-4xl sm:text-5xl font-display font-light text-neutral-400">404</span>

        <div className="space-y-2">
          <h1 className="text-xl font-display font-semibold text-neutral-900">
            Sayfa Bulunamadı
          </h1>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Aradığınız mimari proje veya sayfa taşınmış ya da mevcut olmayabilir.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-6 py-3 bg-neutral-900 text-white rounded-xl text-xs uppercase tracking-widest font-semibold hover:bg-black transition-all flex items-center gap-2"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Ana Sayfaya Dön</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
