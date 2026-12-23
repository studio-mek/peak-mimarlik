# PEAK MİMARLIK - Mimarlık & Tasarım Stüdyosu Web Sitesi

**Peak Mimarlık** mimarlık ve tasarım ofisi için geliştirilmiş çağdaş, minimalist, yüksek performanslı ve yönetilebilir 3 sayfalık web sitesi.

---

## ✨ Özellikler

- **Mimari Minimalizm:** Bauhaus & İskandinav esintili ferah, göz yormayan, sade ve prestijli tasarım dili.
- **Header:** Sol tarafta Peak Mimarlık geometrik mimari logosu, sağ tarafta *Projeler* ve *Hakkımızda* bağlantıları.
- **Ana Sayfa:** Mimari vizyon ve manifesto, özenle yerleştirilmiş yüksek çözünürlüklü öne çıkan projeler ve hızlı pop-up etkileşimi.
- **Hakkımızda & İletişim Pop-up:** Tıklandığında açılan pürüzsüz modal penceresi; tasarım felsefesi, hizmet alanları, ofis adresi, telefon, e-posta, çalışma saatleri ve interaktif danışmanlık/mesaj formu.
- **Projeler Sayfası:** Alt alta tek görsel ve başlık ile akıcı şekilde sıralanan projeler listesi, anlık kategori filtreleme (Konut, Ticari, İç Mimari, Villa, Kültürel & Kamusal).
- **Proje Detayı Pop-up:** Herhangi bir projeye tıklandığında açılan detay penceresi; çoklu görsel galerisi, künye tablosu (Konum, Yıl, Alan m², Tipoloji, Hizmetler) ve mimari hikaye metni.
- **Özel Yönetim Paneli (`/admin`):**
  - Proje Ekleme, Düzenleme, Silme, Öne Çıkarma.
  - Hakkımızda metinlerini ve iletişim bilgilerini panelden canlı güncelleme.
  - Gelen müşteri danışmanlık mesajlarını görüntüleme.
  - Demo verileri tek tıkla sıfırlama / geri yükleme.
  - Supabase & Vercel adım adım kurulum rehberi.
- **Sıfır Yapılandırma Desteği (Dual-Mode):** Supabase anahtarları girilmemiş olsa bile zengin mock veriler ve yerel depolama ile anında çalışır. Supabase anahtarları eklendiğinde otomatik olarak bulut veritabanına geçer.

---

## 🚀 Başlarken

### Gereksinimler
- Node.js 18+ veya 20+
- npm veya pnpm / yarn

### Kurulum

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

---

## 🔐 Yönetici Paneli

- **Giriş URL'si:** `/admin` veya `/admin/login`
- **Varsayılan Yönetici Şifresi:** `change-me-in-production`

---

## 🗄️ Supabase Entegrasyonu

1. [Supabase](https://supabase.com) üzerinde yeni bir proje oluşturun.
2. `src/lib/supabase/schema.sql` dosyasındaki SQL kodunu Supabase Dashboard **SQL Editor** bölümüne yapıştırıp çalıştırın.
3. Projenin kök dizinindeki `.env.local` dosyasını oluşturup anahtarlarınızı ekleyin:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

---

## 🌐 Vercel ile Canlıya Alma

1. Projeyi GitHub reponuza push edin.
2. [Vercel](https://vercel.com) paneline gidip **Add New Project &rarr; Import** seçeneği ile reponuzu seçin.
3. Environment Variables kısmına Supabase URL ve Anon Key değerlerinizi ekleyin.
4. **Deploy** butonuna basın. Projeniz saniyeler içinde canlıda!
