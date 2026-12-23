import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const mockPush = vi.fn();
const mockLogin = vi.fn();
const mockResetPassword = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

vi.mock("@/lib/admin-auth", () => ({
  useAdminAuth: () => ({
    isAuthenticated: false,
    userEmail: null,
    login: mockLogin,
    logout: vi.fn(),
    updatePassword: vi.fn(),
    resetPassword: mockResetPassword,
  }),
}));

import AdminLoginPage from "../page";
import { SettingsProvider } from "@/context/settings-context";

vi.mock("@/lib/supabase/client", () => ({
  supabase: null,
  isSupabaseConfigured: false,
}));

function renderLogin() {
  return render(
    <SettingsProvider>
      <AdminLoginPage />
    </SettingsProvider>
  );
}

describe("AdminLoginPage", () => {
  beforeEach(() => {
    mockPush.mockReset();
    mockLogin.mockReset();
    mockResetPassword.mockReset();
  });

  it("shows error message when login fails", async () => {
    mockLogin.mockResolvedValueOnce({ success: false, error: "E-posta veya şifre hatalı." });
    const user = userEvent.setup();

    renderLogin();

    await user.type(screen.getByPlaceholderText("ornek@peakmimarlik.com"), "admin@peakmimarlik.com");
    await user.type(screen.getByPlaceholderText("Şifrenizi girin"), "wrongpass");
    await user.click(screen.getByRole("button", { name: /Yönetici Paneline Gir/i }));

    await waitFor(() => {
      expect(screen.getByText("E-posta veya şifre hatalı.")).toBeInTheDocument();
    });
    expect(mockPush).not.toHaveBeenCalled();
  });

  it("redirects to /mertkaanerdem when login succeeds", async () => {
    mockLogin.mockResolvedValueOnce({ success: true });
    const user = userEvent.setup();

    renderLogin();

    await user.type(screen.getByPlaceholderText("ornek@peakmimarlik.com"), "admin@peakmimarlik.com");
    await user.type(screen.getByPlaceholderText("Şifrenizi girin"), "correctpass");
    await user.click(screen.getByRole("button", { name: /Yönetici Paneline Gir/i }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith("admin@peakmimarlik.com", "correctpass");
      expect(mockPush).toHaveBeenCalledWith("/mertkaanerdem");
    });
  });

  it("sends password reset email when Şifremi Unuttum is used", async () => {
    mockResetPassword.mockResolvedValueOnce({ success: true });
    const user = userEvent.setup();

    renderLogin();

    await user.click(screen.getByRole("button", { name: /Şifremi Unuttum/i }));
    await user.type(screen.getByPlaceholderText("ornek@peakmimarlik.com"), "admin@peakmimarlik.com");
    await user.click(screen.getByRole("button", { name: /Sıfırlama Bağlantısı Gönder/i }));

    await waitFor(() => {
      expect(mockResetPassword).toHaveBeenCalledWith("admin@peakmimarlik.com");
      expect(
        screen.getByText(/Şifre sıfırlama bağlantısı e-posta adresinize gönderildi/i)
      ).toBeInTheDocument();
    });
  });
});
