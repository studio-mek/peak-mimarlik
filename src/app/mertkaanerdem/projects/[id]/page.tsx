"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getProjects, saveProject } from "@/lib/data-service";
import { uploadImageFile } from "@/lib/upload-service";
import { Project, ProjectCategory } from "@/types";
import { slugify } from "@/lib/utils";
import { 
  ArrowLeft, 
  Save, 
  Plus, 
  Trash2, 
  Upload, 
  CheckCircle2, 
  AlertCircle,
  Loader2, 
  Link as LinkIcon,
} from "lucide-react";

export default function ProjectFormPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params?.id as string;
  const isNew = projectId === "new";

  const coverInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<Partial<Project>>({
    title: "",
    slug: "",
    category: "Konut",
    summary: "",
    description: "",
    cover_image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "İstanbul",
    year: String(new Date().getFullYear()),
    area: "350 m²",
    client: "Özel Müşteri",
    services: ["Mimari Tasarım", "İç Mimari"],
    is_featured: false,
    sort_order: 1
  });

  const [servicesInput, setServicesInput] = useState("Mimari Tasarım, İç Mimari");
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [showCoverUrlInput, setShowCoverUrlInput] = useState(false);
  const [showGalleryUrlInput, setShowGalleryUrlInput] = useState(false);

  useEffect(() => {
    if (!isNew) {
      getProjects().then((projects) => {
        const found = projects.find((p) => p.id === projectId);
        if (found) {
          setFormData(found);
          setServicesInput(found.services?.join(", ") || "");
        }
      });
    }
  }, [isNew, projectId]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData((prev) => ({
      ...prev,
      title,
      slug: isNew ? slugify(title) : prev.slug,
    }));
  };

  // Cover Image File Upload
  const handleCoverFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingCover(true);
    setStatus(null);
    try {
      const url = await uploadImageFile(file);
      setFormData((prev) => ({ ...prev, cover_image: url }));
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Kapak görseli yüklenirken hata oluştu.",
      });
    } finally {
      setUploadingCover(false);
      if (coverInputRef.current) coverInputRef.current.value = "";
    }
  };

  // Gallery Multiple Files Upload
  const handleGalleryFilesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingGallery(true);
    setStatus(null);
    try {
      const uploadPromises = Array.from(files).map((f) => uploadImageFile(f));
      const urls = await Promise.all(uploadPromises);
      setFormData((prev) => ({
        ...prev,
        gallery: [...(prev.gallery || []), ...urls],
      }));
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Galeri görselleri yüklenirken hata oluştu.",
      });
    } finally {
      setUploadingGallery(false);
      if (galleryInputRef.current) galleryInputRef.current.value = "";
    }
  };

  const handleAddGalleryUrl = () => {
    setFormData((prev) => ({
      ...prev,
      gallery: [...(prev.gallery || []), ""],
    }));
  };

  const handleGalleryChange = (index: number, value: string) => {
    setFormData((prev) => {
      const updated = [...(prev.gallery || [])];
      updated[index] = value;
      return { ...prev, gallery: updated };
    });
  };

  const handleRemoveGalleryImage = (index: number) => {
    setFormData((prev) => {
      const updated = [...(prev.gallery || [])];
      updated.splice(index, 1);
      return { ...prev, gallery: updated };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);

    const services = (servicesInput || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      await saveProject({
        ...formData,
        id: isNew ? undefined : projectId,
        services,
      });

      setStatus({ type: "success", text: "Proje başarıyla kaydedildi!" });
      setTimeout(() => {
        router.push("/mertkaanerdem/projects");
      }, 1000);
    } catch (err) {
      console.error("Save error", err);
      setStatus({
        type: "error",
        text:
          err instanceof Error && err.message
            ? err.message
            : "Hata oluştu, lütfen tekrar deneyin.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 text-neutral-900">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-200 pb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/mertkaanerdem/projects"
            className="p-2 rounded-lg border border-neutral-300 hover:bg-neutral-100 transition-colors text-neutral-900"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-display font-bold text-neutral-900">
              {isNew ? "Yeni Proje Ekle" : `Projeyi Düzenle: ${formData.title}`}
            </h1>
            <p className="text-xs text-neutral-600 font-medium mt-0.5">
              Projenin görsel, künye ve mimari açıklama bilgilerini güncelleyin
            </p>
          </div>
        </div>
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

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* 1. Temel Bilgiler */}
        <div className="space-y-4">
          <h2 className="text-xs uppercase tracking-widest font-bold text-neutral-700">
            1. Temel Proje Bilgileri
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Proje Adı *
              </label>
              <input
                type="text"
                required
                value={formData.title || ""}
                onChange={handleTitleChange}
                placeholder="Örn: Ayvalık Taş Evi"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Kategori *
              </label>
              <select
                value={formData.category || "Konut"}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as ProjectCategory })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 font-medium"
              >
                <option value="Konut">Konut</option>
                <option value="Ticari">Ticari</option>
                <option value="İç Mimari">İç Mimari</option>
                <option value="Villa">Villa</option>
                <option value="Kültürel & Kamusal">Kültürel & Kamusal</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                URL Belirteci (Slug) *
              </label>
              <input
                type="text"
                required
                value={formData.slug || ""}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder="ayvalik-tas-evi"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>

            <div className="flex items-center gap-3 pt-6">
              <label className="flex items-center gap-2 text-xs font-bold text-neutral-800 uppercase tracking-wider cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.is_featured || false}
                  onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                  className="w-4 h-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900"
                />
                <span>Ana Sayfada Öne Çıkar</span>
              </label>
            </div>
          </div>
        </div>

        {/* 2. Künye & Lokasyon */}
        <div className="space-y-4 pt-4 border-t border-neutral-200">
          <h2 className="text-xs uppercase tracking-widest font-bold text-neutral-700">
            2. Künye & Teknik Detaylar
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Konum (Şehir / Semt)
              </label>
              <input
                type="text"
                value={formData.location || ""}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Ayvalık, Balıkesir"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Yıl
              </label>
              <input
                type="text"
                value={formData.year || ""}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                placeholder="2024"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Alan (m²)
              </label>
              <input
                type="text"
                value={formData.area || ""}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                placeholder="410 m²"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Müşteri / İşveren
              </label>
              <input
                type="text"
                value={formData.client || ""}
                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                placeholder="Özel Müşteri / Firma"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
                Hizmetler (Virgülle ayırın)
              </label>
              <input
                type="text"
                value={servicesInput}
                onChange={(e) => setServicesInput(e.target.value)}
                placeholder="Mimari Tasarım, İç Mimari, Şantiye Denetimi"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>
          </div>
        </div>

        {/* 3. Metinler & Hikaye */}
        <div className="space-y-4 pt-4 border-t border-neutral-200">
          <h2 className="text-xs uppercase tracking-widest font-bold text-neutral-700">
            3. Açıklama & Mimari Hikaye
          </h2>

          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
              Kısa Özet (Liste ve kartlarda görünür)
            </label>
            <input
              type="text"
              value={formData.summary || ""}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              placeholder="Zeytinlik içinde, yaz sıcağını kıran derin saçakları ve avlusuyla dört mevsim yaşanabilen bir ev."
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1.5">
              Detaylı Mimari Açıklama (Pop-up içinde görünür)
            </label>
            <textarea
              rows={5}
              value={formData.description || ""}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Projenin konsepti, ışık kullanımı, malzeme tercihleri ve mimari yaklaşımı..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 leading-relaxed"
            />
          </div>
        </div>

        {/* 4. Görseller & Dosya Yükleme */}
        <div className="space-y-6 pt-4 border-t border-neutral-200">
          <h2 className="text-xs uppercase tracking-widest font-bold text-neutral-700">
            4. Görseller (Bilgisayardan Yükle veya Link Ekle)
          </h2>

          {/* KAPAK GÖRSELİ */}
          <div className="p-5 rounded-2xl border border-neutral-200 bg-neutral-50 space-y-4">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-neutral-900 uppercase tracking-wider">
                Ana Kapak Görseli *
              </label>
              <button
                type="button"
                onClick={() => setShowCoverUrlInput(!showCoverUrlInput)}
                className="text-xs text-neutral-600 hover:text-neutral-900 font-semibold underline inline-flex items-center gap-1 cursor-pointer"
              >
                <LinkIcon className="w-3 h-3" />
                <span>{showCoverUrlInput ? "Dosya Yükleme Moduna Geç" : "Manuel URL ile Gir"}</span>
              </button>
            </div>

            {/* Hidden File Input for Cover */}
            <input
              type="file"
              ref={coverInputRef}
              accept="image/*"
              onChange={handleCoverFileUpload}
              className="hidden"
            />

            {!showCoverUrlInput ? (
              <div className="space-y-3">
                <div
                  onClick={() => coverInputRef.current?.click()}
                  className="border-2 border-dashed border-neutral-300 hover:border-neutral-900 rounded-xl p-6 text-center cursor-pointer bg-white transition-all hover:bg-neutral-50 flex flex-col items-center justify-center gap-2 group"
                >
                  {uploadingCover ? (
                    <div className="flex items-center gap-2 text-neutral-900 font-semibold text-xs">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Görsel yükleniyor ve işleniyor...</span>
                    </div>
                  ) : (
                    <>
                      <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-900 group-hover:scale-110 transition-transform">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-neutral-900 block">
                          Bilgisayardan Kapak Görseli Seçin
                        </span>
                        <span className="text-[11px] text-neutral-500 font-medium">
                          PNG, JPG veya WEBP (Tıklayın veya dosyayı buraya bırakın)
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {formData.cover_image && (
                  <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-neutral-200">
                    <div className="w-16 h-12 rounded-lg bg-neutral-100 overflow-hidden shrink-0 border border-neutral-300">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={formData.cover_image} alt="Kapak önizleme" className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-bold text-neutral-900 block truncate">Kapak Görseli Hazır</span>
                      <span className="text-[10px] font-mono text-neutral-500 block truncate">{formData.cover_image.slice(0, 60)}...</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => coverInputRef.current?.click()}
                      className="text-xs font-bold text-neutral-900 hover:underline px-2 py-1 rounded border border-neutral-300 cursor-pointer"
                    >
                      Değiştir
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex gap-3">
                <input
                  type="url"
                  required
                  value={formData.cover_image || ""}
                  onChange={(e) => setFormData({ ...formData, cover_image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
                {formData.cover_image && (
                  <div className="w-11 h-11 rounded-lg bg-neutral-200 overflow-hidden shrink-0 border border-neutral-300">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={formData.cover_image} alt="Kapak önizleme" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* POP-UP GALERİ GÖRSELLERİ */}
          <div className="p-5 rounded-2xl border border-neutral-200 bg-neutral-50 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-xs font-bold text-neutral-900 uppercase tracking-wider">
                  Pop-up Galeri Görselleri ({formData.gallery?.length || 0})
                </label>
                <p className="text-[11px] text-neutral-600 font-medium mt-0.5">
                  Proje detay penceresinde kaydırılacak fotoğraflar
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowGalleryUrlInput(!showGalleryUrlInput)}
                  className="text-xs text-neutral-600 hover:text-neutral-900 font-semibold underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <LinkIcon className="w-3 h-3" />
                  <span>{showGalleryUrlInput ? "Dosya Modu" : "URL Modu"}</span>
                </button>
              </div>
            </div>

            {/* Hidden Multiple File Input for Gallery */}
            <input
              type="file"
              ref={galleryInputRef}
              accept="image/*"
              multiple
              onChange={handleGalleryFilesUpload}
              className="hidden"
            />

            {!showGalleryUrlInput && (
              <div
                onClick={() => galleryInputRef.current?.click()}
                className="border-2 border-dashed border-neutral-300 hover:border-neutral-900 rounded-xl p-6 text-center cursor-pointer bg-white transition-all hover:bg-neutral-50 flex flex-col items-center justify-center gap-2 group"
              >
                {uploadingGallery ? (
                  <div className="flex items-center gap-2 text-neutral-900 font-semibold text-xs">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Görseller yükleniyor ve galeriye ekleniyor...</span>
                  </div>
                ) : (
                  <>
                    <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-900 group-hover:scale-110 transition-transform">
                      <Upload className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-neutral-900 block">
                        Bilgisayardan Çoklu Görsel Yükleyin (Tek Seferde Birden Fazla Seçebilirsiniz)
                      </span>
                      <span className="text-[11px] text-neutral-500 font-medium">
                        Birden fazla fotoğrafı aynı anda seçip galeriye ekleyebilirsiniz
                      </span>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Gallery Thumbnails Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {formData.gallery?.map((img, idx) => (
                <div
                  key={idx}
                  className="relative group rounded-xl overflow-hidden border border-neutral-300 bg-white aspect-[4/3] shadow-sm"
                >
                  {img ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={img} alt={`Galeri ${idx + 1}`} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-400 text-xs font-mono">
                      URL Yok
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleRemoveGalleryImage(idx)}
                      className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors cursor-pointer shadow-md"
                      title="Görseli Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-mono font-bold">
                    {idx + 1}
                  </span>
                </div>
              ))}
            </div>

            {showGalleryUrlInput && (
              <div className="space-y-3 pt-3 border-t border-neutral-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-800">URL Listesi Olarak Düzenle:</span>
                  <button
                    type="button"
                    onClick={handleAddGalleryUrl}
                    className="text-xs font-bold text-neutral-900 hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>URL Satırı Ekle</span>
                  </button>
                </div>

                {formData.gallery?.map((img, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="url"
                      value={img}
                      onChange={(e) => handleGalleryChange(idx, e.target.value)}
                      placeholder="https://..."
                      className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-neutral-300 text-xs font-mono text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveGalleryImage(idx)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Submit */}
        <div className="pt-6 border-t border-neutral-200 flex items-center justify-end gap-3">
          <Link
            href="/mertkaanerdem/projects"
            className="px-5 py-2.5 rounded-xl border border-neutral-300 text-xs uppercase tracking-wider font-bold text-neutral-900 hover:bg-neutral-100 transition-colors"
          >
            İptal
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 bg-neutral-900 text-white text-xs uppercase tracking-widest font-bold rounded-xl hover:bg-black active:scale-95 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Kaydediliyor..." : "Projeyi Kaydet"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
