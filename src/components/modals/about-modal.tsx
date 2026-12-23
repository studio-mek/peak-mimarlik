"use client";

import React, { useState, useEffect } from "react";
import { useModal } from "@/context/modal-context";
import { useSiteSettings } from "@/context/settings-context";
import { submitContactMessage } from "@/lib/data-service";
import { 
  X, 
  Mail, 
  Phone, 
  Instagram, 
  Linkedin, 
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

export function AboutModal() {
  const { isAboutOpen, closeAbout } = useModal();
  const { settings } = useSiteSettings();
  const [activeTab, setActiveTab] = useState<"about" | "services" | "contact">("about");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus(null);

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const message = formData.message.trim();

    if (!name) {
      setFormStatus({ type: "error", text: "Lütfen adınızı ve soyadınızı girin." });
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormStatus({ type: "error", text: "Lütfen geçerli bir e-posta adresi girin." });
      return;
    }
    if (!phone) {
      setFormStatus({ type: "error", text: "Lütfen telefon numaranızı girin." });
      return;
    }
    if (message.length < 10) {
      setFormStatus({
        type: "error",
        text: "Mesajınız en az 10 karakter olmalıdır.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await submitContactMessage({
        name,
        email,
        phone,
        subject: formData.subject.trim() || undefined,
        message,
      });
      setFormStatus({
        type: "success",
        text: "Mesajınız başarıyla iletildi. En kısa sürede size dönüş yapacağız.",
      });
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setFormStatus({
        type: "error",
        text:
          err instanceof Error && err.message
            ? err.message
            : "Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (isAboutOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAbout();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isAboutOpen, closeAbout]);

  if (!isAboutOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 animate-fade-in"
    >
      {/* Dark frosted Backdrop */}
      <div
        onClick={closeAbout}
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity"
      />

      {/* Solid Opaque White Modal Container with clean borders and high contrast */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white text-neutral-900 rounded-2xl border border-neutral-200 shadow-2xl overflow-hidden flex flex-col z-10 animate-scale-in">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 sm:px-10 py-5 border-b border-neutral-200 bg-white sticky top-0 z-20">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-500 font-bold">
              {settings.about_modal_tag || "Arch Studio Mimarlık"}
            </span>
            <h2 id="about-modal-title" className="text-xl sm:text-2xl font-display font-semibold tracking-tight text-neutral-900 mt-0.5">
              {settings.about_modal_title || "Hakkımızda & İletişim"}
            </h2>
          </div>

          <button
            onClick={closeAbout}
            className="p-2.5 rounded-full text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-neutral-200 px-6 sm:px-10 bg-neutral-50 text-sm font-medium">
          <button
            onClick={() => setActiveTab("about")}
            className={`py-3.5 mr-8 border-b-2 tracking-wider uppercase text-xs transition-colors cursor-pointer ${
              activeTab === "about"
                ? "border-neutral-900 text-neutral-900 font-bold"
                : "border-transparent text-neutral-500 hover:text-neutral-900"
            }`}
          >
            {settings.about_tab1_label || "Felsefe & Vizyon"}
          </button>
          <button
            onClick={() => setActiveTab("services")}
            className={`py-3.5 mr-8 border-b-2 tracking-wider uppercase text-xs transition-colors cursor-pointer ${
              activeTab === "services"
                ? "border-neutral-900 text-neutral-900 font-bold"
                : "border-transparent text-neutral-500 hover:text-neutral-900"
            }`}
          >
            {settings.about_tab2_label || "Hizmetlerimiz"}
          </button>
          <button
            onClick={() => setActiveTab("contact")}
            className={`py-3.5 border-b-2 tracking-wider uppercase text-xs transition-colors cursor-pointer ${
              activeTab === "contact"
                ? "border-neutral-900 text-neutral-900 font-bold"
                : "border-transparent text-neutral-500 hover:text-neutral-900"
            }`}
          >
            {settings.about_tab3_label || "İletişim & Randevu"}
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 space-y-8 bg-white">
          {/* TAB 1: ABOUT */}
          {activeTab === "about" && (
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl font-display font-medium text-neutral-900 leading-snug">
                  {settings.about_subtitle}
                </h3>
                <div className="w-16 h-[2px] bg-neutral-900" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-neutral-700 leading-relaxed text-sm sm:text-base">
                <p>{settings.about_description_p1}</p>
                <p>{settings.about_description_p2}</p>
              </div>

              {/* Architectural Quote Box */}
              <div className="p-6 sm:p-8 bg-neutral-100 rounded-xl border border-neutral-200 relative">
                <div className="flex items-center gap-2 mb-3 text-xs tracking-widest uppercase text-neutral-600 font-semibold">
                  <Sparkles className="w-4 h-4 text-neutral-900" />
                  <span>Tasarım Manifestosu</span>
                </div>
                <blockquote className="text-base sm:text-lg font-serif italic text-neutral-900 leading-relaxed">
                  &ldquo;{settings.philosophy}&rdquo;
                </blockquote>
              </div>

              {/* Stats / Numbers */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-neutral-200">
                <div className="space-y-1">
                  <span className="text-2xl sm:text-3xl font-display font-bold text-neutral-900">
                    {settings.stat_1_number || "35+"}
                  </span>
                  <p className="text-xs uppercase tracking-wider text-neutral-600 font-medium">
                    {settings.stat_1_label || "Tamamlanan Proje"}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="text-2xl sm:text-3xl font-display font-bold text-neutral-900">
                    {settings.stat_2_number || "10+"}
                  </span>
                  <p className="text-xs uppercase tracking-wider text-neutral-600 font-medium">
                    {settings.stat_2_label || "Yıllık Deneyim"}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="text-2xl sm:text-3xl font-display font-bold text-neutral-900">
                    {settings.stat_3_number || "100%"}
                  </span>
                  <p className="text-xs uppercase tracking-wider text-neutral-600 font-medium">
                    {settings.stat_3_label || "Özgün Mimari"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SERVICES */}
          {activeTab === "services" && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-2">
                <h3 className="text-xl font-display font-semibold text-neutral-900">
                  Mimari & İç Mimari Hizmet Alanlarımız
                </h3>
                <p className="text-sm text-neutral-600">
                  Konsept geliştirmeden uygulama detaylarına kadar her ölçekte profesyonel mimari çözümler.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {settings.services?.map((svc, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl border border-neutral-200 bg-neutral-50 hover:border-neutral-900 transition-all"
                  >
                    <div className="text-xs font-mono text-neutral-500 font-semibold mb-2">0{idx + 1}.</div>
                    <h4 className="font-bold text-base text-neutral-900 mb-1.5">{svc.title}</h4>
                    <p className="text-sm text-neutral-700 leading-relaxed">{svc.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CONTACT */}
          {activeTab === "contact" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-xl font-display font-semibold text-neutral-900">
                  Bizimle İletişime Geçin
                </h3>
                <p className="text-sm text-neutral-600 mt-1">
                  Yeni bir proje, arazi analizi veya fikir alışverişi için bize doğrudan ulaşabilirsiniz.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-3.5 p-5 rounded-xl bg-neutral-50 border border-neutral-200">
                  <Mail className="w-5 h-5 text-neutral-900 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-500 block font-semibold">E-Posta</span>
                    <a href={`mailto:${settings.contact_email}`} className="text-neutral-900 font-medium hover:underline mt-0.5 block">
                      {settings.contact_email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-5 rounded-xl bg-neutral-50 border border-neutral-200">
                  <Phone className="w-5 h-5 text-neutral-900 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-500 block font-semibold">Telefon</span>
                    <a href={`tel:${settings.contact_phone}`} className="text-neutral-900 font-medium hover:underline mt-0.5 block">
                      {settings.contact_phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleContactSubmit} className="space-y-4 pt-2 border-t border-neutral-200" noValidate>
                <div className="pt-2">
                  <h4 className="text-base font-display font-semibold text-neutral-900">
                    Mesaj Gönderin
                  </h4>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    Proje detaylarınızı veya randevu talebinizi aşağıdaki formdan iletebilirsiniz.
                  </p>
                </div>

                {formStatus && (
                  <div
                    role="alert"
                    className={`flex items-start gap-2.5 p-3.5 rounded-xl text-sm font-medium border ${
                      formStatus.type === "success"
                        ? "bg-green-50 text-green-800 border-green-200"
                        : "bg-red-50 text-red-800 border-red-200"
                    }`}
                  >
                    {formStatus.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-green-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                    )}
                    <span>{formStatus.text}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wider text-neutral-700 block">
                      Ad Soyad *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Adınız Soyadınız"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 focus:border-neutral-900"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-wider text-neutral-700 block">
                      E-Posta *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ornek@eposta.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 focus:border-neutral-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="text-xs font-semibold uppercase tracking-wider text-neutral-700 block">
                      Telefon *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="05XX XXX XX XX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 focus:border-neutral-900"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="text-xs font-semibold uppercase tracking-wider text-neutral-700 block">
                      Konu
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Villa Tasarımı, İç Mimari vb."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 focus:border-neutral-900"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wider text-neutral-700 block">
                    Mesajınız *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Projenizden veya talebinizden kısaca bahsedin..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 focus:border-neutral-900 resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neutral-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-black active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? "Gönderiliyor..." : "Mesajı Gönder"}</span>
                </button>
              </form>

              {/* Social links */}
              {(settings.instagram_url || settings.linkedin_url) && (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {settings.instagram_url && (
                    <a
                      href={settings.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-300 text-xs uppercase tracking-wider font-semibold text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>Instagram</span>
                    </a>
                  )}
                  {settings.linkedin_url && (
                    <a
                      href={settings.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-300 text-xs uppercase tracking-wider font-semibold text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:px-10 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between text-xs text-neutral-600">
          <span>Arch Studio Mimarlık © {new Date().getFullYear()}</span>
          <button
            onClick={closeAbout}
            className="hover:text-neutral-900 underline uppercase tracking-wider font-semibold cursor-pointer"
          >
            Pencereyi Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
