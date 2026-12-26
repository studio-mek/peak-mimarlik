-- =========================================================
-- PEAK MİMARLIK - SUPABASE DATABASE SCHEMA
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

-- Indexler (Performans ve Hızlı Filtreleme İçin)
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

-- 4. ROW LEVEL SECURITY (RLS) POLİTİKALARI
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Herkes okuyabilir (Public Read)
CREATE POLICY "Public Read Projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public Read Site Settings" ON public.site_settings FOR SELECT USING (true);

-- İletişim formu mesajlarını herkes gönderebilir (Public Insert Messages)
CREATE POLICY "Public Insert Messages" ON public.messages FOR INSERT WITH CHECK (true);

-- Oturum açmış adminler her şeyi yapabilir (Full Admin Access)
CREATE POLICY "Admin Full Access Projects" ON public.projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Settings" ON public.site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Messages" ON public.messages FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 5. STORAGE BUCKET (Görsel Yüklemeleri İçin)
-- Supabase Storage menüsünden 'project-images' adında bir public bucket oluşturabilirsiniz.
INSERT INTO storage.buckets (id, name, public) 
VALUES ('project-images', 'project-images', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public Read Project Images" ON storage.objects FOR SELECT USING (bucket_id = 'project-images');
CREATE POLICY "Admin Upload Project Images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'project-images');
CREATE POLICY "Admin Delete Project Images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'project-images');

-- =========================================================
-- BAŞLANGIÇ VERİLERİ (SEED DATA)
-- =========================================================

INSERT INTO public.projects (title, slug, category, summary, description, cover_image, gallery, location, year, area, client, services, is_featured, sort_order)
VALUES 
(
  'Ayvalık Taş Evi',
  'ayvalik-tas-evi',
  'Villa',
  'Zeytinlik içinde, yaz sıcağını kıran derin saçakları ve avlusuyla dört mevsim yaşanabilen bir ev.',
  'Ayvalık sırtlarında, rüzgârı bol bir zeytinliğin kenarında konumlanan bu evi sadece yazlık değil, yılın on iki ayı rahatça kullanılacak şekilde planladık. Yöreden çıkan sarımsak taşını yalın beton yüzeylerle bir araya getirdik.',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
  ARRAY[
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85'
  ],
  'Ayvalık, Balıkesir',
  '2024',
  '410 m²',
  'Özel Konut',
  ARRAY['Mimari Proje', 'İç Mekân Tasarımı', 'Peyzaj'],
  true,
  1
),
(
  'Cihangir Çatı Dairesi',
  'cihangir-cati-dairesi',
  'İç Mimari',
  '1960''lardan kalma bir apartmanın en üst katında, duvarları azaltılıp gün ışığına açılan sade bir yenileme.',
  'Cihangir''de 1968 yapımı bir apartmanın çatı katında yer alan daire, yıllar içinde eklenen küçük odalar yüzünden karanlık ve sıkışık bir hale gelmişti. Taşıyıcı sisteme dokunmadan gereksiz bölücüleri kaldırdık.',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85',
  ARRAY[
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85'
  ],
  'Beyoğlu, İstanbul',
  '2024',
  '165 m²',
  'Özel Konut',
  ARRAY['İç Mekân Tasarımı', 'Sabit Mobilya'],
  true,
  2
),
(
  'Karaköy Tasarım Atölyesi',
  'karakoy-tasarim-atolyesi',
  'Ticari',
  'Eski bir han katında, yüksek tavanlı ve doğal havalandırmalı yeni bir çalışma ortamı.',
  'Karaköy''deki eski bir ticaret hanının iki katını birleştirerek otuz kişilik bir tasarım ve yazılım ekibi için yeniden düzenledik. Alçak asma tavanları söküp binanın özgün betonarme kirişlerini ortaya çıkardık.',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85',
  ARRAY[
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85',
    'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1800&q=85'
  ],
  'Karaköy, İstanbul',
  '2023',
  '780 m²',
  'Nokta İletişim',
  ARRAY['İç Mimari Proje', 'Akustik Çözüm'],
  true,
  3
)
ON CONFLICT (slug) DO NOTHING;
