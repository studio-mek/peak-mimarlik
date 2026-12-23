"use client";

import React, { useState } from "react";
import { Copy, Check, ExternalLink, Database } from "lucide-react";

const SQL_SCHEMA = `-- =========================================================
-- ARCH STUDIO MİMARLIK - SUPABASE DATABASE SCHEMA
-- Bu scripti Supabase Dashboard -> SQL Editor kısmına yapıştırıp "Run" edebilirsiniz.
-- =========================================================

-- 1. PROJELER TABLOSU (projects)
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    category TEXT NOT NULL DEFAULT 'Konut',
    summary TEXT,
    description TEXT,
    cover_image TEXT NOT NULL,
    gallery TEXT[] DEFAULT '{}',
    location TEXT,
    year TEXT,
    area TEXT,
    client TEXT,
    services TEXT[] DEFAULT '{}',
    is_featured BOOLEAN DEFAULT false,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_category ON public.projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_sort_order ON public.projects(sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_projects_is_featured ON public.projects(is_featured);

-- 2. SİTE AYARLARI TABLOSU (site_settings)
CREATE TABLE IF NOT EXISTS public.site_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT NOT NULL UNIQUE,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. İLETİŞİM MESAJLARI TABLOSU (messages)
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. RLS POLİTİKALARI
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public Read Projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public Read Site Settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Public Insert Messages" ON public.messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin Full Access Projects" ON public.projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Settings" ON public.site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Messages" ON public.messages FOR ALL TO authenticated USING (true) WITH CHECK (true);
`;

export default function SupabaseGuidePage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SQL_SCHEMA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-4xl text-neutral-900">
      {/* Admin-only Notice */}
      <div className="p-5 rounded-xl bg-red-50 border-2 border-red-300 text-red-700">
        <p className="text-lg sm:text-xl font-bold tracking-tight">
          Burayı karıştırma, Mertkaan ile alakalı burası
        </p>
      </div>

      {/* Header */}
      <div className="border-b border-neutral-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-700">
          <Database className="w-4 h-4 text-neutral-900" />
          <span>Veritabanı Entegrasyonu</span>
        </div>
        <h1 className="text-2xl font-display font-bold text-neutral-900 mt-1">
          Supabase & Vercel Kurulum Rehberi
        </h1>
        <p className="text-xs text-neutral-600 font-medium mt-1">
          Arch Studio web sitesini Supabase PostgreSQL veritabanına ve Vercel platformuna bağlama adımları
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-6">
        {/* Step 1 */}
        <div className="p-6 rounded-xl border border-neutral-200 bg-neutral-50 space-y-3 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-neutral-900 text-white text-xs font-bold flex items-center justify-center">
              1
            </span>
            <h2 className="text-base font-bold text-neutral-900">
              Supabase Projesi Oluşturun
            </h2>
          </div>
          <p className="text-xs text-neutral-700 leading-relaxed font-medium">
            <a
              href="https://supabase.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-900 underline inline-flex items-center gap-1 font-bold"
            >
              supabase.com <ExternalLink className="w-3 h-3" />
            </a>{" "}
            adresine gidin, ücretsiz bir hesap oluşturun ve <strong>&ldquo;Arch Studio&rdquo;</strong> adında yeni bir proje başlatın.
          </p>
        </div>

        {/* Step 2 */}
        <div className="p-6 rounded-xl border border-neutral-200 bg-neutral-50 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-neutral-900 text-white text-xs font-bold flex items-center justify-center">
                2
              </span>
              <h2 className="text-base font-bold text-neutral-900">
                SQL Şemasını Çalıştırın
              </h2>
            </div>

            <button
              onClick={handleCopy}
              className="px-3.5 py-1.5 rounded-lg bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-black transition-all cursor-pointer shadow-sm"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-400" />
                  <span>Kopyalandı!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>SQL Kodunu Kopyala</span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs text-neutral-700 leading-relaxed font-medium">
            Supabase sol menüsünden <strong>SQL Editor</strong> sekmesine tıklayın, yeni bir sorgu açıp aşağıdaki kodu yapıştırın ve <strong>&ldquo;Run&rdquo;</strong> butonuna basın:
          </p>

          <pre className="p-4 rounded-lg bg-neutral-950 text-neutral-100 text-xs font-mono overflow-x-auto max-h-60 border border-neutral-800">
            {SQL_SCHEMA}
          </pre>
        </div>

        {/* Step 3 */}
        <div className="p-6 rounded-xl border border-neutral-200 bg-neutral-50 space-y-3 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-neutral-900 text-white text-xs font-bold flex items-center justify-center">
              3
            </span>
            <h2 className="text-base font-bold text-neutral-900">
              API Anahtarlarını Ekleyin (.env.local & Vercel)
            </h2>
          </div>

          <p className="text-xs text-neutral-700 leading-relaxed font-medium">
            Supabase panelinde <strong>Project Settings &rarr; API</strong> kısmından aşağıdaki değerleri kopyalayın:
          </p>

          <div className="p-4 rounded-lg bg-white border border-neutral-300 font-mono text-xs space-y-2">
            <div>
              <span className="text-neutral-600">NEXT_PUBLIC_SUPABASE_URL=</span>
              <span className="text-neutral-900 font-bold">https://[PROJE_ID].supabase.co</span>
            </div>
            <div>
              <span className="text-neutral-600">NEXT_PUBLIC_SUPABASE_ANON_KEY=</span>
              <span className="text-neutral-900 font-bold">eyJhbGciOiJIUzI1NiIsInR5...</span>
            </div>
          </div>

          <p className="text-xs text-neutral-700 leading-relaxed font-medium">
            Bu değişkenleri yerel ortamda projenin kök dizinindeki <code>.env.local</code> dosyasına, Vercel üzerinde ise projenizin <strong>Settings &rarr; Environment Variables</strong> bölümüne ekleyin.
          </p>
        </div>

        {/* Step 4 */}
        <div className="p-6 rounded-xl border border-neutral-200 bg-neutral-50 space-y-3 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-neutral-900 text-white text-xs font-bold flex items-center justify-center">
              4
            </span>
            <h2 className="text-base font-bold text-neutral-900">
              Vercel ile Tek Tıkla Canlıya Alma
            </h2>
          </div>

          <p className="text-xs text-neutral-700 leading-relaxed font-medium">
            GitHub reponuzu Vercel hesabınıza bağlayın (<strong>Add New Project &rarr; Import</strong>). Vercel Next.js ayarlarını otomatik algılayacak ve birkaç saniye içinde projenizi dünya çapında yayına alacaktır!
          </p>
        </div>
      </div>
    </div>
  );
}
