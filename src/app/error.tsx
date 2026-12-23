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
      <div className="max-w-md w-full text-center space-y-6 bg-white p-8 rounded-2xl border border-neutral-200 shadow-lg text-neutral-900">
        <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center mx-auto text-neutral-900 font-bold text-lg">
          !
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-display font-semibold text-neutral-900">
            Bir Şeyler Ters Gitti
          </h2>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Sayfa yüklenirken geçici bir sorun oluştu. Lütfen tekrar deneyin.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 bg-neutral-900 text-white rounded-xl text-xs uppercase tracking-wider font-semibold hover:bg-black transition-all flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Yeniden Dene</span>
          </button>

          <Link
            href="/"
            className="px-5 py-2.5 border border-neutral-300 text-neutral-900 rounded-xl text-xs uppercase tracking-wider font-semibold hover:bg-neutral-100 transition-all flex items-center gap-2"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Ana Sayfa</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
