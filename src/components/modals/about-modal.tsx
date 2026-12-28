"use client";

import React, { useState, useEffect } from "react";
import { useModal } from "@/context/modal-context";
import { useSiteSettings } from "@/context/settings-context";
import { submitContactMessage } from "@/lib/data-service";
import { sanitizeHref } from "@/lib/sanitize-html";
import { Logo } from "@/components/logo";
import {
  X,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Clock,
} from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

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

  const tabs: { id: "about" | "services" | "contact"; num: string; label: string }[] = [
    { id: "about", num: "01", label: settings.about_tab1_label || "Ofisimiz" },
    { id: "services", num: "02", label: settings.about_tab2_label || "Neler Yapıyoruz?" },
    { id: "contact", num: "03", label: settings.about_tab3_label || "İletişim & Randevu" },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      className="fixed inset-0 z-50 flex justify-end animate-fade-in"
    >
      {/* Frosted Navy Backdrop */}
      <div
        onClick={closeAbout}
        className="fixed inset-0 bg-peak-navy/75 backdrop-blur-sm transition-opacity"
      />

      {/* Right-Anchored Full-Height Architectural Dossier Drawer */}
      <div className="relative z-10 w-full max-w-5xl h-full bg-peak-card text-peak-blue border-l-4 border-peak-brass shadow-2xl flex flex-col md:flex-row overflow-hidden">
        {/* LEFT SIDEBAR RAIL (Desktop: Vertical Dark Blue Index | Mobile: Compact Top Header) */}
        <aside className="md:w-72 lg:w-80 shrink-0 bg-peak-blue text-peak-paper flex flex-col justify-between border-b-2 md:border-b-0 md:border-r-2 border-peak-brass/60">
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-3">
                <div className="pointer-events-none">
                  <Logo isDark />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-peak-brass">
                  DOSYA // {settings.about_modal_tag || "Peak Mimarlık"}
                </p>
              </div>

              <button
                onClick={closeAbout}
                className="md:hidden p-2 border border-peak-paper/25 text-peak-paper hover:bg-peak-brass hover:text-peak-blue transition-colors cursor-pointer"
                aria-label="Kapat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Vertical Section Index */}
            <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-1 md:pb-0">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-3 text-left font-mono text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer flex items-center gap-3 shrink-0 border ${
                      active
                        ? "bg-peak-paper text-peak-blue border-peak-brass font-semibold"
                        : "bg-peak-navy/40 text-peak-paper/75 border-peak-paper/15 hover:text-peak-paper hover:border-peak-brass/60"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`text-[10px] font-semibold ${
                        active ? "text-peak-brass" : "text-peak-brass/75"
                      }`}
                    >
                      {tab.num}
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Desktop Studio Contact Footer inside Dark Rail */}
          <div className="hidden md:block p-8 border-t border-peak-paper/15 space-y-3 text-xs bg-peak-navy/40">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-peak-brass font-semibold">
              OFİS KÜNYESİ
            </div>
            {settings.contact_address && (
              <p className="text-peak-paper/80 leading-relaxed flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-peak-brass shrink-0 mt-0.5" />
                <span>{settings.contact_address}</span>
              </p>
            )}
            {settings.contact_hours && (
              <p className="text-peak-paper/70 font-mono text-[11px] flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-peak-brass shrink-0 mt-0.5" />
                <span>{settings.contact_hours}</span>
              </p>
            )}
            <div className="pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-peak-paper/50">
              Peak Mimarlık © {new Date().getFullYear()}
            </div>
          </div>
        </aside>

        {/* RIGHT CONTENT PANE (Archival Drafting Sheet) */}
        <div className="flex-1 flex flex-col min-h-0 bg-peak-card bg-pafta-grid">
          {/* Desktop Top Bar */}
          <div className="flex items-center justify-between px-6 sm:px-10 py-5 border-b border-peak-blue/20 bg-peak-surface/90 shrink-0">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-peak-brass font-semibold">
                {activeTab === "about"
                  ? "BÖLÜM 01 // KURUMSAL"
                  : activeTab === "services"
                  ? "BÖLÜM 02 // UZMANLIK"
                  : "BÖLÜM 03 // İLETİŞİM"}
              </span>
              <h2
                id="about-modal-title"
                className="text-xl sm:text-2xl font-display font-semibold tracking-tight text-peak-blue mt-0.5"
              >
                {settings.about_modal_title || "Hakkımızda & İletişim"}
              </h2>
            </div>

            <button
              onClick={closeAbout}
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2 border border-peak-blue/30 text-peak-blue hover:bg-peak-blue hover:text-peak-paper font-mono text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
              aria-label="Kapat"
            >
              <span>Kapat</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 space-y-8">
            {/* TAB 1: ABOUT */}
            {activeTab === "about" && (
              <div className="space-y-8 animate-fade-in">
                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-display font-medium text-peak-blue leading-snug">
                    {settings.about_subtitle}
                  </h3>
                  <div className="w-16 h-[3px] bg-peak-brass" />
                </div>

                {/* Stats Strip First for Editorial Punch */}
                <div className="grid grid-cols-3 border-2 border-peak-blue bg-peak-card divide-x divide-peak-blue/20">
                  <div className="p-4 sm:p-5">
                    <span className="text-2xl sm:text-3xl font-display font-bold text-peak-blue block">
                      {settings.stat_1_number || "42"}
                    </span>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-peak-slate mt-1">
                      {settings.stat_1_label || "Teslim Edilen İş"}
                    </p>
                  </div>
                  <div className="p-4 sm:p-5">
                    <span className="text-2xl sm:text-3xl font-display font-bold text-peak-blue block">
                      {settings.stat_2_number || "12"}
                    </span>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-peak-slate mt-1">
                      {settings.stat_2_label || "Yıllık Pratik"}
                    </p>
                  </div>
                  <div className="p-4 sm:p-5">
                    <span className="text-2xl sm:text-3xl font-display font-bold text-peak-brass block">
                      {settings.stat_3_number || "8"}
                    </span>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-peak-slate mt-1">
                      {settings.stat_3_label || "Farklı Şehir"}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-peak-slate leading-relaxed text-sm sm:text-base">
                  <p>{settings.about_description_p1}</p>
                  <p>{settings.about_description_p2}</p>
                </div>

                {/* Architectural Quote Block */}
                <div className="p-6 sm:p-8 bg-peak-blue text-peak-paper border-l-4 border-peak-brass">
                  <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-peak-brass font-semibold block mb-3">
                    OFİS NOTU
                  </span>
                  <blockquote className="text-base sm:text-lg font-serif italic text-peak-paper leading-relaxed">
                    &ldquo;{settings.philosophy}&rdquo;
                  </blockquote>
                </div>
              </div>
            )}

            {/* TAB 2: SERVICES */}
            {activeTab === "services" && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-display font-semibold text-peak-blue">
                    Çalışma Alanlarımız
                  </h3>
                  <p className="text-sm text-peak-slate">
                    İlk görüşmeden şantiye teslimine kadar projenin her aşamasında yanınızdayız.
                  </p>
                </div>

                <div className="divide-y divide-peak-blue/20 border-2 border-peak-blue bg-peak-card">
                  {settings.services?.map((svc, idx) => (
                    <div
                      key={idx}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6 hover:bg-peak-surface/60 transition-colors"
                    >
                      <span className="font-mono text-xs text-peak-brass font-semibold shrink-0 pt-0.5">
                        0{idx + 1} //
                      </span>
                      <div className="space-y-1.5">
                        <h4 className="font-display font-semibold text-base text-peak-blue">
                          {svc.title}
                        </h4>
                        <p className="text-sm text-peak-slate leading-relaxed">
                          {svc.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: CONTACT */}
            {activeTab === "contact" && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-semibold text-peak-blue">
                    Konuşalım
                  </h3>
                  <p className="text-sm text-peak-slate mt-1">
                    Aklınızda bir proje, arsa ya da yenileme fikri varsa uğrayabilir veya aşağıdan yazabilirsiniz.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-3.5 p-4 bg-peak-card border border-peak-blue/25">
                    <Mail className="w-5 h-5 text-peak-brass shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-peak-slate block font-semibold">
                        E-Posta
                      </span>
                      <a
                        href={`mailto:${settings.contact_email}`}
                        className="text-peak-blue font-medium hover:underline mt-0.5 block"
                      >
                        {settings.contact_email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 bg-peak-card border border-peak-blue/25">
                    <Phone className="w-5 h-5 text-peak-brass shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-peak-slate block font-semibold">
                        Telefon
                      </span>
                      <a
                        href={`tel:${settings.contact_phone}`}
                        className="text-peak-blue font-mono text-xs font-medium hover:underline mt-1 block"
                      >
                        {settings.contact_phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <form
                  onSubmit={handleContactSubmit}
                  className="space-y-4 p-5 sm:p-6 bg-peak-card border-2 border-peak-blue"
                  noValidate
                >
                  <div>
                    <h4 className="text-base font-display font-semibold text-peak-blue">
                      Mesaj Gönderin
                    </h4>
                    <p className="text-xs text-peak-slate mt-0.5">
                      Proje detaylarınızı veya randevu talebinizi aşağıdaki formdan iletebilirsiniz.
                    </p>
                  </div>

                  {formStatus && (
                    <div
                      role="alert"
                      className={`flex items-start gap-2.5 p-3.5 text-sm font-medium border ${
                        formStatus.type === "success"
                          ? "bg-emerald-50 text-emerald-900 border-emerald-300"
                          : "bg-red-50 text-red-900 border-red-300"
                      }`}
                    >
                      {formStatus.type === "success" ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
                      ) : (
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" />
                      )}
                      <span>{formStatus.text}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-peak-blue block"
                      >
                        Ad Soyad *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Adınız Soyadınız"
                        className="w-full px-3.5 py-2.5 border border-peak-blue/30 bg-peak-paper text-sm text-peak-blue placeholder:text-peak-slate/60 focus:outline-none focus:border-peak-brass"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-peak-blue block"
                      >
                        E-Posta *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ornek@eposta.com"
                        className="w-full px-3.5 py-2.5 border border-peak-blue/30 bg-peak-paper text-sm text-peak-blue placeholder:text-peak-slate/60 focus:outline-none focus:border-peak-brass"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-peak-blue block"
                      >
                        Telefon *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="05XX XXX XX XX"
                        className="w-full px-3.5 py-2.5 border border-peak-blue/30 bg-peak-paper text-sm text-peak-blue placeholder:text-peak-slate/60 focus:outline-none focus:border-peak-brass"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-subject"
                        className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-peak-blue block"
                      >
                        Konu
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Ev yenileme, yeni yapı, ofis vb."
                        className="w-full px-3.5 py-2.5 border border-peak-blue/30 bg-peak-paper text-sm text-peak-blue placeholder:text-peak-slate/60 focus:outline-none focus:border-peak-brass"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-peak-blue block"
                    >
                      Mesajınız *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Projenizden veya talebinizden kısaca bahsedin..."
                      className="w-full px-3.5 py-2.5 border border-peak-blue/30 bg-peak-paper text-sm text-peak-blue placeholder:text-peak-slate/60 focus:outline-none focus:border-peak-brass resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3 bg-peak-blue text-peak-paper font-mono text-xs font-semibold uppercase tracking-[0.2em] hover:bg-peak-navy shadow-[4px_4px_0px_#c88a2e] transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-peak-brass" />
                    <span>{isSubmitting ? "Gönderiliyor..." : "Mesajı Gönder"}</span>
                  </button>
                </form>

                {/* Social links */}
                {(() => {
                  const instagramHref = sanitizeHref(settings.instagram_url);
                  const linkedinHref = sanitizeHref(settings.linkedin_url);
                  if (!instagramHref && !linkedinHref) return null;
                  return (
                    <div className="flex flex-wrap items-center gap-3">
                      {instagramHref && (
                        <a
                          href={instagramHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 border border-peak-blue/30 bg-peak-card font-mono text-xs uppercase tracking-[0.18em] font-semibold text-peak-blue hover:bg-peak-blue hover:text-peak-paper transition-colors"
                        >
                          <InstagramIcon className="w-4 h-4" />
                          <span>Instagram</span>
                        </a>
                      )}
                      {linkedinHref && (
                        <a
                          href={linkedinHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 border border-peak-blue/30 bg-peak-card font-mono text-xs uppercase tracking-[0.18em] font-semibold text-peak-blue hover:bg-peak-blue hover:text-peak-paper transition-colors"
                        >
                          <LinkedinIcon className="w-4 h-4" />
                          <span>LinkedIn</span>
                        </a>
                      )}
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
