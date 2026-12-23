"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getProjects, getContactMessages, resetProjectsToInitial } from "@/lib/data-service";
import { Project, ContactMessage } from "@/types";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { 
  Layers, 
  MessageSquare, 
  Plus, 
  RotateCcw, 
  Database, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle
} from "lucide-react";

export default function AdminDashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [resetMessage, setResetMessage] = useState("");

  useEffect(() => {
    getProjects().then(setProjects);
    getContactMessages().then(setMessages);
  }, []);

  const handleResetData = async () => {
    if (confirm("Tüm projeleri varsayılan Arch Studio mimari portfolyo verilerine sıfırlamak istediğinize emin misiniz?")) {
      await resetProjectsToInitial();
      const p = await getProjects();
      setProjects(p);
      setResetMessage("Projeler varsayılan mimari verilerle yenilendi!");
      setTimeout(() => setResetMessage(""), 3000);
    }
  };

  return (
    <div className="space-y-8 text-neutral-900">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-neutral-900">
            Genel Bakış & İstatistikler
          </h1>
          <p className="text-xs text-neutral-600 font-medium mt-1">
            Arch Studio içerik durumu ve hızlı işlemler
          </p>
        </div>

        <Link
          href="/mertkaanerdem/projects/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-black transition-all self-start shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Proje Ekle</span>
        </Link>
      </div>

      {resetMessage && (
        <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-green-600" />
          <span>{resetMessage}</span>
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-6 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
          <div className="flex items-center justify-between text-neutral-600">
            <span className="text-xs uppercase tracking-wider font-bold">Toplam Proje</span>
            <Layers className="w-4 h-4 text-neutral-900" />
          </div>
          <div className="text-3xl font-display font-bold text-neutral-900">
            {projects.length}
          </div>
          <p className="text-[11px] text-neutral-600 font-medium">
            {projects.filter((p) => p.is_featured).length} tanesi ana sayfada öne çıkarılıyor
          </p>
        </div>

        <div className="p-6 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
          <div className="flex items-center justify-between text-neutral-600">
            <span className="text-xs uppercase tracking-wider font-bold">Gelen Mesajlar</span>
            <MessageSquare className="w-4 h-4 text-neutral-900" />
          </div>
          <div className="text-3xl font-display font-bold text-neutral-900">
            {messages.length}
          </div>
          <p className="text-[11px] text-neutral-600 font-medium">
            İletişim formundan gönderilen müşteri talepleri
          </p>
        </div>

        <div className="p-6 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
          <div className="flex items-center justify-between text-neutral-600">
            <span className="text-xs uppercase tracking-wider font-bold">Veritabanı Durumu</span>
            <Database className="w-4 h-4 text-neutral-900" />
          </div>
          <div className="text-base font-display font-bold text-neutral-900 flex items-center gap-2 mt-1">
            {isSupabaseConfigured ? (
              <span className="text-green-700 flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-4 h-4 text-green-600" /> Supabase Aktif
              </span>
            ) : (
              <span className="text-amber-700 flex items-center gap-1.5 font-bold">
                <AlertCircle className="w-4 h-4 text-amber-600" /> Yerel / Demo Modu
              </span>
            )}
          </div>
          <p className="text-[11px] text-neutral-600 font-medium">
            {isSupabaseConfigured ? "PostgreSQL & Auth bağlı" : ".env.local içinde anahtar bekleniyor"}
          </p>
        </div>
      </div>

      {/* Supabase Banner if not configured */}
      {!isSupabaseConfigured && (
        <div className="p-6 rounded-xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-neutral-900">
              Supabase Veritabanınızı Bağlamak İster misiniz?
            </h3>
            <p className="text-xs text-neutral-700 max-w-xl font-normal leading-relaxed">
              Projeleri ve ayarları bulutta saklamak, birden çok cihazdan yönetmek ve görsel yüklemeleri için Supabase bağlantınızı birkaç adımda tamamlayabilirsiniz.
            </p>
          </div>
          <Link
            href="/mertkaanerdem/supabase-guide"
            className="px-4 py-2 bg-neutral-900 text-white text-xs uppercase tracking-wider font-bold rounded-lg shrink-0 hover:bg-black transition-all"
          >
            Kurulum Rehberi →
          </Link>
        </div>
      )}

      {/* Recent Projects Table Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900">
            Son Projeler
          </h2>
          <Link
            href="/mertkaanerdem/projects"
            className="text-xs text-neutral-700 hover:text-black font-bold inline-flex items-center gap-1"
          >
            <span>Tümünü Yönet ({projects.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="border border-neutral-200 rounded-xl overflow-hidden divide-y divide-neutral-200 bg-white">
          {projects.slice(0, 4).map((p) => (
            <div key={p.id} className="p-4 flex items-center justify-between gap-4 hover:bg-neutral-50 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-lg bg-neutral-200 overflow-hidden shrink-0 border border-neutral-300">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.cover_image} alt={p.title} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-neutral-900 truncate">{p.title}</h4>
                  <p className="text-xs text-neutral-600 font-medium">{p.category} • {p.location} • {p.year}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/mertkaanerdem/projects/${p.id}`}
                  className="px-3.5 py-1.5 rounded-lg border border-neutral-300 text-xs font-bold text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors"
                >
                  Düzenle
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Tools */}
      <div className="pt-6 border-t border-neutral-200 flex items-center justify-between">
        <span className="text-xs text-neutral-500 font-medium">
          Arch Studio v1.0 • Vercel Ready
        </span>
        <button
          onClick={handleResetData}
          className="text-xs text-neutral-700 hover:text-black inline-flex items-center gap-1.5 cursor-pointer underline font-bold"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Demo Verileri Yeniden Yükle</span>
        </button>
      </div>
    </div>
  );
}
