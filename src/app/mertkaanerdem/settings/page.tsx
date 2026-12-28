"use client";

import React, { useState, useEffect } from "react";
import { useSiteSettings } from "@/context/settings-context";
import { useAdminAuth } from "@/lib/admin-auth";
import { SiteSettings } from "@/types";
import { INITIAL_SITE_SETTINGS } from "@/lib/mock-data";
import { sanitizeHeroHtml } from "@/lib/sanitize-html";
import { 
  Save, 
  CheckCircle2, 
  AlertCircle,
  RotateCcw, 
  LayoutTemplate, 
  Sparkles, 
  Flame, 
  Info, 
  Briefcase, 
  PhoneCall, 
  Footprints,
  Eye,
  Code2,
  KeyRound
} from "lucide-react";

export default function AdminSettingsPage() {
  const { settings: globalSettings, updateSettings } = useSiteSettings();
  const { userEmail, updatePassword } = useAdminAuth();
  const [settings, setSettings] = useState<SiteSettings>(globalSettings);
  const [activeTab, setActiveTab] = useState<
    "header" | "hero" | "sections" | "about" | "services" | "contact" | "footer" | "security"
  >("hero");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Password change state
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordStatus, setPasswordStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [updatingPassword, setUpdatingPassword] = useState(false);

  useEffect(() => {
    setSettings(globalSettings);
  }, [globalSettings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      await updateSettings(settings);
      setStatus({ type: "success", text: "Tüm site metinleri ve ayarları başarıyla kaydedildi!" });
      setTimeout(() => setStatus(null), 3500);
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        text:
          err instanceof Error && err.message
            ? `Kayıt sırasında hata oluştu: ${err.message}`
            : "Kayıt sırasında hata oluştu.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (confirm("Tüm site metinlerini ve ayarlarını varsayılan fabrika ayarlarına sıfırlamak istiyor musunuz?")) {
      setStatus(null);
      try {
        setSettings(INITIAL_SITE_SETTINGS);
        await updateSettings(INITIAL_SITE_SETTINGS);
        setStatus({ type: "success", text: "Ayarlar varsayılana sıfırlandı!" });
        setTimeout(() => setStatus(null), 3000);
      } catch (err) {
        console.error(err);
        setStatus({
          type: "error",
          text:
            err instanceof Error && err.message
              ? `Sıfırlama sırasında hata oluştu: ${err.message}`
              : "Sıfırlama sırasında hata oluştu.",
        });
      }
    }
  };

  const handleServiceChange = (index: number, field: "title" | "description", value: string) => {
    const updated = [...(settings.services || INITIAL_SITE_SETTINGS.services)];
    updated[index] = { ...updated[index], [field]: value };
    setSettings({ ...settings, services: updated });
  };

  const handlePasswordUpdate = async () => {
    setPasswordStatus(null);
    if (newPassword.length < 6) {
      setPasswordStatus({ type: "error", text: "Yeni şifre en az 6 karakter olmalıdır." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: "error", text: "Girilen şifreler birbiriyle eşleşmiyor." });
      return;
    }

    setUpdatingPassword(true);
    const result = await updatePassword(newPassword);
    setUpdatingPassword(false);

    if (result.success) {
      setPasswordStatus({ type: "success", text: "Şifreniz başarıyla güncellendi!" });
      setNewPassword("");
      setConfirmPassword("");
    } else {
      setPasswordStatus({ type: "error", text: result.error || "Şifre güncellenemedi." });
    }
  };

  const tabs = [
    { id: "hero", label: "Ana Sayfa - Hero", icon: Sparkles },
    { id: "sections", label: "Öne Çıkanlar & Manifesto", icon: Flame },
    { id: "header", label: "Header & Marka", icon: LayoutTemplate },
    { id: "about", label: "Hakkımızda Pop-up", icon: Info },
    { id: "services", label: "Hizmetlerimiz", icon: Briefcase },
    { id: "contact", label: "İletişim & Sosyal Medya", icon: PhoneCall },
    { id: "footer", label: "Footer & Telif", icon: Footprints },
    { id: "security", label: "Şifre Değiştir", icon: KeyRound },
  ];

  return (
    <div className="space-y-6 text-neutral-900">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-neutral-900">
            Site Metinleri & İçerik Yönetimi
          </h1>
          <p className="text-xs text-neutral-600 font-medium mt-1">
            Ana sayfa başlıkları, butonlar, rozetler, manifestolar ve iletişim bilgilerini sekmelerden canlı düzenleyin
          </p>
        </div>

        <button
          onClick={handleReset}
          type="button"
          className="text-xs text-neutral-700 hover:text-black font-bold inline-flex items-center gap-1.5 cursor-pointer self-start border border-neutral-300 px-3 py-1.5 rounded-lg bg-white hover:bg-neutral-50 shadow-sm"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Fabrika Ayarlarına Sıfırla</span>
        </button>
      </div>

      {status && (
        <div
          role={status.type === "error" ? "alert" : "status"}
          className={`p-4 rounded-xl text-xs font-bold flex items-center gap-2 border ${
            status.type === "success"
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-green-600" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-neutral-200 scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? "bg-neutral-900 text-white shadow-md"
                  : "bg-neutral-50 text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 border border-neutral-200"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8 bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
        
        {/* ========================================= */}
        {/* SEKME 1: ANA SAYFA - HERO                 */}
        {/* ========================================= */}
        {activeTab === "hero" && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-neutral-200 pb-3">
              <h2 className="text-base font-bold text-neutral-900">
                Ana Sayfa Hero (Giriş) Bölümü
              </h2>
              <p className="text-xs text-neutral-600 font-medium">
                Ziyaretçilerin ilk gördüğü büyük başlık, rozet, açıklama ve eylem butonları
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Üst Rozet / Etiket Metni (Badge)
              </label>
              <input
                type="text"
                value={settings.hero_badge || ""}
                onChange={(e) => setSettings({ ...settings, hero_badge: e.target.value })}
                placeholder="İstanbul • Mimarlık Ofisi"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                  Ana Manşet Başlığı (HTML Destekli: &lt;b&gt;, &lt;i&gt;, &lt;br&gt;, &lt;span&gt;) *
                </label>
                <span className="text-[11px] font-semibold text-neutral-500 flex items-center gap-1">
                  <Code2 className="w-3.5 h-3.5" /> HTML Etiketleri Kullanabilirsiniz
                </span>
              </div>
              <textarea
                rows={3}
                required
                value={settings.hero_title_html || ""}
                onChange={(e) => setSettings({ ...settings, hero_title_html: e.target.value })}
                placeholder="İçinde yaşanacak <br /><b>gerçek mekânlar</b> ve <br />sade yapılar."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 leading-relaxed"
              />
              <p className="text-[11px] text-neutral-500 mt-1">
                İpucu: Kalın yapmak istediğiniz kelimeleri <code>&lt;b&gt;metin&lt;/b&gt;</code> veya italik yapmak için <code>&lt;i&gt;metin&lt;/i&gt;</code> içine alabilirsiniz. Satır atlatmak için <code>&lt;br /&gt;</code> ekleyebilirsiniz.
              </p>

              {/* Canlı HTML Önizleme Kutusu */}
              <div className="mt-3 p-4 rounded-xl bg-neutral-50 border border-neutral-300 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-neutral-600">
                  <Eye className="w-3.5 h-3.5 text-neutral-900" />
                  <span>Başlık Canlı Önizlemesi:</span>
                </div>
                <div
                  className="text-xl sm:text-2xl font-display font-light text-neutral-900 leading-snug pt-1"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeHeroHtml(settings.hero_title_html || ""),
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Hero Alt Açıklama Paragrafı
              </label>
              <textarea
                rows={3}
                value={settings.hero_description || ""}
                onChange={(e) => setSettings({ ...settings, hero_description: e.target.value })}
                placeholder="Peak Mimarlık'ta arsayı, gün ışığını ve gündelik hayatı dinleyerek başlıyoruz..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  1. Buton Metni (Siyah Buton)
                </label>
                <input
                  type="text"
                  value={settings.hero_primary_btn_text || ""}
                  onChange={(e) => setSettings({ ...settings, hero_primary_btn_text: e.target.value })}
                  placeholder="Projeleri Gör"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  2. Buton Metni (Hakkımızda Pop-up Butonu)
                </label>
                <input
                  type="text"
                  value={settings.hero_secondary_btn_text || ""}
                  onChange={(e) => setSettings({ ...settings, hero_secondary_btn_text: e.target.value })}
                  placeholder="Ofisimiz & İletişim"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
            </div>
          </div>
        )}

        {/* ========================================= */}
        {/* SEKME 2: ÖNE ÇIKANLAR & MANİFESTO         */}
        {/* ========================================= */}
        {activeTab === "sections" && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-neutral-200 pb-3">
              <h2 className="text-base font-bold text-neutral-900">
                Öne Çıkan Projeler & Manifesto Banner
              </h2>
              <p className="text-xs text-neutral-600 font-medium">
                Ana sayfadaki proje vitrini başlıkları ve alt kısımdaki mimari felsefe kutusu
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Vitrinin Üst Etiketi
                </label>
                <input
                  type="text"
                  value={settings.featured_section_tag || ""}
                  onChange={(e) => setSettings({ ...settings, featured_section_tag: e.target.value })}
                  placeholder="Son Dönem İşler"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Vitrinin Ana Başlığı
                </label>
                <input
                  type="text"
                  value={settings.featured_section_title || ""}
                  onChange={(e) => setSettings({ ...settings, featured_section_title: e.target.value })}
                  placeholder="Seçtiğimiz Projeler"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  &ldquo;Tüm Projeleri Gör&rdquo; Link Metni
                </label>
                <input
                  type="text"
                  value={settings.featured_view_all_text || ""}
                  onChange={(e) => setSettings({ ...settings, featured_view_all_text: e.target.value })}
                  placeholder="Tüm Arşivi Gör"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200 space-y-4">
              <h3 className="text-xs uppercase tracking-widest font-bold text-neutral-700">
                Mimari Manifesto Banner Metinleri
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                    Manifesto Üst Etiketi
                  </label>
                  <input
                    type="text"
                    value={settings.manifesto_tag || ""}
                    onChange={(e) => setSettings({ ...settings, manifesto_tag: e.target.value })}
                    placeholder="Nasıl Çalışıyoruz?"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                    Manifesto Buton Metni
                  </label>
                  <input
                    type="text"
                    value={settings.manifesto_btn_text || ""}
                    onChange={(e) => setSettings({ ...settings, manifesto_btn_text: e.target.value })}
                    placeholder="Bizi Tanıyın"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Manifesto Alıntı Cümlesi (Büyük İtalik Yazı)
                </label>
                <input
                  type="text"
                  value={settings.manifesto_quote || settings.philosophy || ""}
                  onChange={(e) => setSettings({ ...settings, manifesto_quote: e.target.value })}
                  placeholder="İyi bir bina kendini göstermek için bağırmaz..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm italic text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Manifesto Tanıtım Gövde Metni
                </label>
                <textarea
                  rows={3}
                  value={settings.manifesto_body || settings.about_description_p1 || ""}
                  onChange={(e) => setSettings({ ...settings, manifesto_body: e.target.value })}
                  placeholder="Her projeye arsanın rüzgârını, komşu binaları ve gündelik hayatı anlayarak başlıyoruz..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 leading-relaxed"
                />
              </div>
            </div>
          </div>
        )}

        {/* ========================================= */}
        {/* SEKME 3: HEADER & MARKA                   */}
        {/* ========================================= */}
        {activeTab === "header" && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-neutral-200 pb-3">
              <h2 className="text-base font-bold text-neutral-900">
                Header & Logo & Navigasyon
              </h2>
              <p className="text-xs text-neutral-600 font-medium">
                Logo üzerindeki marka metinleri ve üst menü bağlantı başlıkları
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Logo Ana Başlık
                </label>
                <input
                  type="text"
                  value={settings.brand_name_main || ""}
                  onChange={(e) => setSettings({ ...settings, brand_name_main: e.target.value })}
                  placeholder="PEAK"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 font-bold focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Logo Alt Başlık
                </label>
                <input
                  type="text"
                  value={settings.brand_name_sub || ""}
                  onChange={(e) => setSettings({ ...settings, brand_name_sub: e.target.value })}
                  placeholder="MİMARLIK"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 font-bold focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Menü 1. Link Metni
                </label>
                <input
                  type="text"
                  value={settings.nav_projects_label || ""}
                  onChange={(e) => setSettings({ ...settings, nav_projects_label: e.target.value })}
                  placeholder="Projeler"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Menü 2. Link Metni (Pop-up Butonu)
                </label>
                <input
                  type="text"
                  value={settings.nav_about_label || ""}
                  onChange={(e) => setSettings({ ...settings, nav_about_label: e.target.value })}
                  placeholder="Hakkımızda"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200">
              <h3 className="text-xs uppercase tracking-widest font-bold text-neutral-700 mb-3">
                Projeler Sayfası Başlıkları
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                    Projeler Sayfası Üst Etiketi
                  </label>
                  <input
                    type="text"
                    value={settings.projects_page_tag || ""}
                    onChange={(e) => setSettings({ ...settings, projects_page_tag: e.target.value })}
                    placeholder="Peak Mimarlık Arşivi"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                    Projeler Sayfası Ana Başlığı
                  </label>
                  <input
                    type="text"
                    value={settings.projects_page_title || ""}
                    onChange={(e) => setSettings({ ...settings, projects_page_title: e.target.value })}
                    placeholder="Projeler"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================= */}
        {/* SEKME 4: HAKKIMIZDA POP-UP                 */}
        {/* ========================================= */}
        {activeTab === "about" && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-neutral-200 pb-3">
              <h2 className="text-base font-bold text-neutral-900">
                Hakkımızda Pop-up Penceresi Metinleri
              </h2>
              <p className="text-xs text-neutral-600 font-medium">
                Pop-up açıldığında görünen sekmeler, kurumsal açıklamalar ve istatistik sayıları
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Pop-up Üst Etiketi
                </label>
                <input
                  type="text"
                  value={settings.about_modal_tag || ""}
                  onChange={(e) => setSettings({ ...settings, about_modal_tag: e.target.value })}
                  placeholder="Peak Mimarlık"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Pop-up Pencere Başlığı
                </label>
                <input
                  type="text"
                  value={settings.about_modal_title || ""}
                  onChange={(e) => setSettings({ ...settings, about_modal_title: e.target.value })}
                  placeholder="Ofisimiz & İletişim"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  1. Sekme Başlığı
                </label>
                <input
                  type="text"
                  value={settings.about_tab1_label || ""}
                  onChange={(e) => setSettings({ ...settings, about_tab1_label: e.target.value })}
                  placeholder="Ofisimiz"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  2. Sekme Başlığı
                </label>
                <input
                  type="text"
                  value={settings.about_tab2_label || ""}
                  onChange={(e) => setSettings({ ...settings, about_tab2_label: e.target.value })}
                  placeholder="Neler Yapıyoruz?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  3. Sekme Başlığı
                </label>
                <input
                  type="text"
                  value={settings.about_tab3_label || ""}
                  onChange={(e) => setSettings({ ...settings, about_tab3_label: e.target.value })}
                  placeholder="İletişim & Randevu"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Hakkımızda Slogan Başlığı
              </label>
              <input
                type="text"
                value={settings.about_subtitle || ""}
                onChange={(e) => setSettings({ ...settings, about_subtitle: e.target.value })}
                placeholder="Gösterişten uzak, bulunduğu yere yakışan ve gerçekten kullanışlı yapılar tasarlıyoruz."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Tanıtım Paragrafı 1
                </label>
                <textarea
                  rows={4}
                  value={settings.about_description_p1 || ""}
                  onChange={(e) => setSettings({ ...settings, about_description_p1: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Tanıtım Paragrafı 2
                </label>
                <textarea
                  rows={4}
                  value={settings.about_description_p2 || ""}
                  onChange={(e) => setSettings({ ...settings, about_description_p2: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 leading-relaxed"
                />
              </div>
            </div>

            {/* İstatistikler */}
            <div className="pt-4 border-t border-neutral-200">
              <h3 className="text-xs uppercase tracking-widest font-bold text-neutral-700 mb-3">
                İstatistik Kutuları (Sayı ve Etiket)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-3.5 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
                  <span className="text-[10px] uppercase font-bold text-neutral-500">1. İstatistik</span>
                  <input
                    type="text"
                    value={settings.stat_1_number || "42"}
                    onChange={(e) => setSettings({ ...settings, stat_1_number: e.target.value })}
                    placeholder="42"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-bold text-neutral-900"
                  />
                  <input
                    type="text"
                    value={settings.stat_1_label || "Teslim Edilen İş"}
                    onChange={(e) => setSettings({ ...settings, stat_1_label: e.target.value })}
                    placeholder="Teslim Edilen İş"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs text-neutral-700 font-medium"
                  />
                </div>

                <div className="p-3.5 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
                  <span className="text-[10px] uppercase font-bold text-neutral-500">2. İstatistik</span>
                  <input
                    type="text"
                    value={settings.stat_2_number || "12"}
                    onChange={(e) => setSettings({ ...settings, stat_2_number: e.target.value })}
                    placeholder="12"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-bold text-neutral-900"
                  />
                  <input
                    type="text"
                    value={settings.stat_2_label || "Yıllık Pratik"}
                    onChange={(e) => setSettings({ ...settings, stat_2_label: e.target.value })}
                    placeholder="Yıllık Pratik"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs text-neutral-700 font-medium"
                  />
                </div>

                <div className="p-3.5 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
                  <span className="text-[10px] uppercase font-bold text-neutral-500">3. İstatistik</span>
                  <input
                    type="text"
                    value={settings.stat_3_number || "8"}
                    onChange={(e) => setSettings({ ...settings, stat_3_number: e.target.value })}
                    placeholder="8"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-bold text-neutral-900"
                  />
                  <input
                    type="text"
                    value={settings.stat_3_label || "Farklı Şehir"}
                    onChange={(e) => setSettings({ ...settings, stat_3_label: e.target.value })}
                    placeholder="Farklı Şehir"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs text-neutral-700 font-medium"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================= */}
        {/* SEKME 5: HİZMETLERİMİZ                    */}
        {/* ========================================= */}
        {activeTab === "services" && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-neutral-200 pb-3">
              <h2 className="text-base font-bold text-neutral-900">
                Hizmet Alanları (Hakkımızda Pop-up Sekmesi)
              </h2>
              <p className="text-xs text-neutral-600 font-medium">
                Firmanızın sunduğu 4 temel mimari ve tasarım hizmeti
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(settings.services || INITIAL_SITE_SETTINGS.services)?.map((svc, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-neutral-200 bg-neutral-50 space-y-2">
                  <span className="text-[10px] font-mono uppercase text-neutral-600 font-bold">
                    Hizmet 0{idx + 1}
                  </span>
                  <input
                    type="text"
                    value={svc.title}
                    onChange={(e) => handleServiceChange(idx, "title", e.target.value)}
                    placeholder="Hizmet Başlığı"
                    className="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-bold text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                  <textarea
                    rows={3}
                    value={svc.description}
                    onChange={(e) => handleServiceChange(idx, "description", e.target.value)}
                    placeholder="Hizmet Açıklaması"
                    className="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs text-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-900 resize-none leading-relaxed"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================= */}
        {/* SEKME 6: İLETİŞİM & SOSYAL MEDYA          */}
        {/* ========================================= */}
        {activeTab === "contact" && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-neutral-200 pb-3">
              <h2 className="text-base font-bold text-neutral-900">
                İletişim Bilgileri & Sosyal Medya
              </h2>
              <p className="text-xs text-neutral-600 font-medium">
                Sitede yer alan e-posta, telefon, Instagram ve LinkedIn bilgilerini buradan düzenleyin
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  E-Posta Adresi
                </label>
                <input
                  type="email"
                  value={settings.contact_email || ""}
                  onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                  placeholder="info@peakmimarlik.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Telefon Numarası
                </label>
                <input
                  type="text"
                  value={settings.contact_phone || ""}
                  onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                  placeholder="+90 (212) 284 62 15"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={settings.instagram_url || ""}
                  onChange={(e) => setSettings({ ...settings, instagram_url: e.target.value })}
                  placeholder="https://instagram.com/peakmimarlik"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={settings.linkedin_url || ""}
                  onChange={(e) => setSettings({ ...settings, linkedin_url: e.target.value })}
                  placeholder="https://linkedin.com/company/peakmimarlik"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
            </div>
          </div>
        )}

        {/* ========================================= */}
        {/* SEKME 7: FOOTER & TELİF                   */}
        {/* ========================================= */}
        {activeTab === "footer" && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-neutral-200 pb-3">
              <h2 className="text-base font-bold text-neutral-900">
                Footer & Telif Hakları
              </h2>
              <p className="text-xs text-neutral-600 font-medium">
                Sayfanın en altındaki tanıtım yazısı ve telif bilgisi
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Footer Tanıtım Metni
              </label>
              <textarea
                rows={3}
                value={settings.footer_description || ""}
                onChange={(e) => setSettings({ ...settings, footer_description: e.target.value })}
                placeholder="İstanbul merkezli bağımsız mimarlık ve iç mimarlık ofisi. Sade, kullanışlı ve bulunduğu yere yakışan yapılar tasarlıyoruz."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Telif Hakkı Metni (Copyright)
              </label>
              <input
                type="text"
                value={settings.footer_copyright || ""}
                onChange={(e) => setSettings({ ...settings, footer_copyright: e.target.value })}
                placeholder="Peak Mimarlık. Tüm hakları saklıdır."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>
          </div>
        )}

        {/* ========================================= */}
        {/* SEKME 8: ŞİFRE DEĞİŞTİR                   */}
        {/* ========================================= */}
        {activeTab === "security" && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-neutral-200 pb-3">
              <h2 className="text-base font-bold text-neutral-900">
                Yönetici Şifresini Değiştir
              </h2>
              <p className="text-xs text-neutral-600 font-medium">
                {userEmail ? `Aktif hesap: ${userEmail}` : "Yönetici hesabınızın giriş şifresini buradan güncelleyebilirsiniz."}
              </p>
            </div>

            {passwordStatus && (
              <div
                className={`p-3.5 rounded-xl text-xs font-bold border ${
                  passwordStatus.type === "success"
                    ? "bg-green-50 border-green-200 text-green-800"
                    : "bg-red-50 border-red-200 text-red-700"
                }`}
              >
                {passwordStatus.text}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Yeni Şifre (En az 6 karakter)
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                  Yeni Şifre (Tekrar)
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={handlePasswordUpdate}
                disabled={updatingPassword}
                className="px-6 py-2.5 bg-neutral-900 text-white text-xs uppercase tracking-widest font-bold rounded-xl hover:bg-black active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer disabled:opacity-50 shadow-md"
              >
                <KeyRound className="w-4 h-4" />
                <span>{updatingPassword ? "Güncelleniyor..." : "Şifreyi Güncelle"}</span>
              </button>
            </div>
          </div>
        )}

        {/* Submit */}
        {activeTab !== "security" && (
          <div className="pt-6 border-t border-neutral-200 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-7 py-3 bg-neutral-900 text-white text-xs uppercase tracking-widest font-bold rounded-xl hover:bg-black active:scale-95 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 shadow-md"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Kaydediliyor..." : "Tüm Değişiklikleri Kaydet"}</span>
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
