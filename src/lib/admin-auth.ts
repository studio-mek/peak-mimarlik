"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase, isSupabaseConfigured } from "./supabase/client";

const ADMIN_AUTH_KEY = "peak_mimarlik_admin_authenticated";

export function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      let mounted = true;

      supabase.auth.getSession().then(({ data: { session } }) => {
        if (!mounted) return;
        setIsAuthenticated(Boolean(session));
        setUserEmail(session?.user?.email ?? null);
      });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!mounted) return;
        setIsAuthenticated(Boolean(session));
        setUserEmail(session?.user?.email ?? null);
      });

      return () => {
        mounted = false;
        subscription.unsubscribe();
      };
    } else if (typeof window !== "undefined") {
      const auth = localStorage.getItem(ADMIN_AUTH_KEY);
      setIsAuthenticated(auth === "true");
    }
  }, []);

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error || !data.session) {
        return {
          success: false,
          error: "E-posta veya şifre hatalı.",
        };
      }

      setIsAuthenticated(true);
      setUserEmail(data.session.user.email ?? null);
      return { success: true };
    }

    // Fallback strictly disabled when Supabase is configured
    if (isSupabaseConfigured) {
      return {
        success: false,
        error: "Kimlik doğrulama servisi hazır değil.",
      };
    }

    const fallbackPass = process.env.NEXT_PUBLIC_ADMIN_PASS;
    if (fallbackPass && password === fallbackPass) {
      localStorage.setItem(ADMIN_AUTH_KEY, "true");
      setIsAuthenticated(true);
      return { success: true };
    }
    return { success: false, error: "Geçersiz şifre." };
  };

  const updatePassword = async (
    newPassword: string
  ): Promise<{ success: boolean; error?: string }> => {
    if (!isSupabaseConfigured || !supabase) {
      return {
        success: false,
        error: "Şifre değiştirme için Supabase bağlantısı gereklidir.",
      };
    }

    if (newPassword.length < 6) {
      return {
        success: false,
        error: "Yeni şifre en az 6 karakter olmalıdır.",
      };
    }

    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      return {
        success: false,
        error: error.message || "Şifre güncellenirken bir hata oluştu.",
      };
    }

    return { success: true };
  };

  const resetPassword = async (
    email: string
  ): Promise<{ success: boolean; error?: string }> => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return {
        success: false,
        error: "Lütfen geçerli bir e-posta adresi girin.",
      };
    }

    if (!isSupabaseConfigured || !supabase) {
      return {
        success: false,
        error: "Şifre sıfırlama için Supabase bağlantısı gereklidir.",
      };
    }

    const redirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/mertkaanerdem/settings`
        : undefined;

    const { error } = await supabase.auth.resetPasswordForEmail(trimmedEmail, {
      redirectTo,
    });

    if (error) {
      return {
        success: false,
        error: error.message || "Şifre sıfırlama e-postası gönderilemedi.",
      };
    }

    return { success: true };
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    } else if (typeof window !== "undefined") {
      localStorage.removeItem(ADMIN_AUTH_KEY);
    }
    setIsAuthenticated(false);
    setUserEmail(null);
    router.push("/mertkaanerdem/login");
  };

  return { isAuthenticated, userEmail, login, logout, updatePassword, resetPassword };
}
