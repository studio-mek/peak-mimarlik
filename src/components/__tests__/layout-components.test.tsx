import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("@/lib/supabase/client", () => ({
  supabase: null,
  isSupabaseConfigured: false,
}));

import { Header } from "../header";
import { Footer } from "../footer";
import NotFound from "@/app/not-found";
import ErrorPage from "@/app/error";
import { ModalProvider } from "@/context/modal-context";
import { SettingsProvider } from "@/context/settings-context";

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <SettingsProvider>
      <ModalProvider>{ui}</ModalProvider>
    </SettingsProvider>
  );
}

describe("Header", () => {
  it("renders navigation links and toggles mobile menu", async () => {
    const user = userEvent.setup();
    await act(async () => {
      renderWithProviders(<Header />);
    });

    expect(screen.getByRole("link", { name: /Projeler/i })).toHaveAttribute("href", "/projeler");

    const toggleBtn = screen.getByRole("button", { name: /Menüyü aç\/kapat/i });
    await user.click(toggleBtn);

    expect(screen.getByRole("link", { name: /Ana Sayfa/i })).toHaveAttribute("href", "/");
  });
});

describe("Footer", () => {
  it("renders contact links and does not expose public /admin link", async () => {
    await act(async () => {
      renderWithProviders(<Footer />);
    });

    expect(screen.getByRole("heading", { name: "İletişim" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ana Sayfa/i })).toHaveAttribute("href", "/");
    expect(screen.queryByRole("link", { name: /Yönetici Girişi/i })).not.toBeInTheDocument();

    const allLinks = screen.getAllByRole("link");
    expect(allLinks.some((l) => l.getAttribute("href") === "/admin")).toBe(false);
  });
});

describe("NotFound page", () => {
  it("renders 404 message and home link", () => {
    render(<NotFound />);
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByText("Sayfa Bulunamadı")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ana Sayfaya Dön/i })).toHaveAttribute("href", "/");
  });
});

describe("Error page", () => {
  it("renders error message and calls reset on retry", async () => {
    const user = userEvent.setup();
    const reset = vi.fn();
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    render(<ErrorPage error={new Error("Test crash")} reset={reset} />);

    expect(screen.getByText("Bir Şeyler Ters Gitti")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Yeniden Dene/i }));
    expect(reset).toHaveBeenCalledTimes(1);

    consoleSpy.mockRestore();
  });
});
