"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAdminAuth } from "@/lib/admin-auth";
import {
  Layers,
  Settings,
  MessageSquare,
  Database,
  LogOut,
  ExternalLink,
  Plus,
  LayoutDashboard,
} from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase/client";

export function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, logout } = useAdminAuth();

  const isLoginPage = pathname === "/mertkaanerdem/login";

  // Auth protection
  useEffect(() => {
    if (!isLoginPage && isAuthenticated === false) {
      router.replace("/mertkaanerdem/login");
    }
  }, [isLoginPage, isAuthenticated, router]);

  // If on login page, just render children without sidebar
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Block rendering both while checking (null) and while redirecting (false)
  if (isAuthenticated !== true) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-sm text-neutral-600 font-medium">
        {isAuthenticated === false
          ? "Giriş sayfasına yönlendiriliyor..."
          : "Yönetici oturumu kontrol ediliyor..."}
      </div>
    );
  }

  const navItems = [
    { href: "/mertkaanerdem", label: "Genel Bakış", icon: LayoutDashboard },
    { href: "/mertkaanerdem/projects", label: "Projeler", icon: Layers },
    { href: "/mertkaanerdem/settings", label: "Hakkımızda & İletişim", icon: Settings },
    { href: "/mertkaanerdem/messages", label: "Gelen Mesajlar", icon: MessageSquare },
    { href: "/mertkaanerdem/supabase-guide", label: "Supabase & Veritabanı", icon: Database },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 text-neutral-900">
      {/* Top Admin Notice Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-white border border-neutral-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">
            Peak Mimarlık Yönetim Paneli
          </span>
          <span
            className={`text-[11px] px-2.5 py-0.5 rounded-full font-mono font-semibold ${
              isSupabaseConfigured
                ? "bg-green-100 text-green-800 border border-green-300"
                : "bg-amber-100 text-amber-800 border border-amber-300"
            }`}
          >
            {isSupabaseConfigured ? "Supabase: Bağlı (Canlı)" : "Mod: Yerel / Demo"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="text-xs text-neutral-700 hover:text-black font-semibold inline-flex items-center gap-1 transition-colors"
          >
            <span>Siteyi Görüntüle</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
          <button
            onClick={logout}
            className="text-xs text-red-600 hover:text-red-700 inline-flex items-center gap-1 font-bold transition-colors cursor-pointer"
          >
            <LogOut className="w-3 h-3" />
            <span>Çıkış</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Sidebar Nav */}
        <aside className="md:col-span-3 space-y-2">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href !== "/mertkaanerdem" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? "bg-neutral-900 text-white shadow-md"
                      : "text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 bg-white border border-neutral-200"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-4">
            <Link
              href="/mertkaanerdem/projects/new"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-dashed border-neutral-400 hover:border-neutral-900 text-xs uppercase tracking-widest font-bold text-neutral-900 hover:bg-neutral-100 transition-all bg-white"
            >
              <Plus className="w-4 h-4" />
              <span>Yeni Proje Ekle</span>
            </Link>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="md:col-span-9 bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 min-h-[600px] shadow-sm text-neutral-900">
          {children}
        </main>
      </div>
    </div>
  );
}
