"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App error:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6 bg-peak-card p-8 border-2 border-peak-blue shadow-[6px_6px_0px_#c88a2e] text-peak-blue">
        <div className="w-12 h-12 bg-peak-blue text-peak-brass flex items-center justify-center mx-auto font-mono font-bold text-lg">
          !
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-display font-semibold text-peak-blue">
            Bir Şeyler Ters Gitti
          </h2>
          <p className="text-xs text-peak-slate leading-relaxed">
            Sayfa yüklenirken geçici bir sorun oluştu. Lütfen tekrar deneyin.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 bg-peak-blue text-peak-paper font-mono text-xs uppercase tracking-wider font-semibold hover:bg-peak-navy transition-all flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-peak-brass" />
            <span>Yeniden Dene</span>
          </button>

          <Link
            href="/"
            className="px-5 py-2.5 border border-peak-blue text-peak-blue font-mono text-xs uppercase tracking-wider font-semibold hover:bg-peak-surface transition-all flex items-center gap-2"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Ana Sayfa</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
