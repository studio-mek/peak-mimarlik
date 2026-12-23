"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/lib/admin-auth";
import { Logo } from "@/components/logo";
import { ArrowRight, Key, Mail } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [resetMessage, setResetMessage] = useState("");
  const [isResetMode, setIsResetMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { login, resetPassword } = useAdminAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResetMessage("");

    const result = await login(email, password);
    if (result.success) {
      router.push("/mertkaanerdem");
    } else {
      setError(result.error || "E-posta veya şifre hatalı.");
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResetMessage("");

    const result = await resetPassword(email);
    setLoading(false);

    if (result.success) {
      setResetMessage(
        "Şifre sıfırlama bağlantısı e-posta adresinize gönderildi. Lütfen gelen kutunuzu kontrol edin."
      );
    } else {
      setError(result.error || "Şifre sıfırlama e-postası gönderilemedi.");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 text-neutral-900">
      <div className="w-full max-w-md space-y-8 bg-white p-8 sm:p-10 rounded-2xl border border-neutral-200 shadow-xl">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <Logo />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-display font-bold text-neutral-900">
              {isResetMode ? "Şifre Sıfırlama" : "Yönetici Paneli Girişi"}
            </h1>
            <p className="text-xs text-neutral-600 font-medium">
              {isResetMode
                ? "Kayıtlı yönetici e-posta adresinizi girin, size sıfırlama bağlantısı gönderelim."
                : "Peak Mimarlık web sitesi içerik ve portfolyo yönetim sistemi"}
            </p>
          </div>
        </div>

        {isResetMode ? (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-bold text-neutral-700 mb-1.5">
                E-Posta Adresi
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ornek@peakmimarlik.com"
                  className="w-full px-4 py-3 pl-10 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 transition"
                />
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {error}
              </div>
            )}

            {resetMessage && (
              <div className="p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-xs font-semibold">
                {resetMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-neutral-900 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-black active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-md"
            >
              {loading ? (
                <span>Gönderiliyor...</span>
              ) : (
                <>
                  <span>Sıfırlama Bağlantısı Gönder</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsResetMode(false);
                setError("");
                setResetMessage("");
              }}
              className="w-full py-2 text-xs font-semibold text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer"
            >
              Giriş ekranına dön
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-bold text-neutral-700 mb-1.5">
                E-Posta Adresi
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ornek@peakmimarlik.com"
                  className="w-full px-4 py-3 pl-10 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 transition"
                />
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs uppercase tracking-wider font-bold text-neutral-700">
                  Şifre
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setIsResetMode(true);
                    setError("");
                    setResetMessage("");
                  }}
                  className="text-xs font-semibold text-neutral-600 hover:text-neutral-900 underline cursor-pointer"
                >
                  Şifremi Unuttum
                </button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Şifrenizi girin"
                  className="w-full px-4 py-3 pl-10 rounded-xl bg-white border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 transition"
                />
                <Key className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-neutral-900 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-black active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-md"
            >
              {loading ? (
                <span>Giriş Yapılıyor...</span>
              ) : (
                <>
                  <span>Yönetici Paneline Gir</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
