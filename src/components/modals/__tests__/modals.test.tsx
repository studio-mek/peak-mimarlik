import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, act, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("@/lib/supabase/client", () => ({
  supabase: null,
  isSupabaseConfigured: false,
}));

import { ModalProvider, useModal } from "@/context/modal-context";
import { SettingsProvider } from "@/context/settings-context";
import { ProjectModal } from "../project-modal";
import { AboutModal } from "../about-modal";
import { INITIAL_PROJECTS } from "@/lib/mock-data";
import { getContactMessages } from "@/lib/data-service";

function TestTrigger() {
  const { openProject, openAbout } = useModal();
  return (
    <div>
      <button onClick={() => openProject(INITIAL_PROJECTS[0])}>Open First Project</button>
      <button onClick={openAbout}>Open About Modal</button>
    </div>
  );
}

describe("ProjectModal & AboutModal", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.pushState({}, "", "/");
  });

  it("copies shareable URL with ?proje=<slug> when Share is clicked", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    await act(async () => {
      render(
        <SettingsProvider>
          <ModalProvider>
            <TestTrigger />
            <ProjectModal />
          </ModalProvider>
        </SettingsProvider>
      );
    });

    await user.click(screen.getByText("Open First Project"));
    const shareBtn = screen.getByTitle("Proje Bağlantısını Kopyala");
    await user.click(shareBtn);

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText.mock.calls[0][0]).toContain(`?proje=${INITIAL_PROJECTS[0].slug}`);
  });

  it("validates and submits the contact form in AboutModal", async () => {
    const user = userEvent.setup();

    await act(async () => {
      render(
        <SettingsProvider>
          <ModalProvider>
            <TestTrigger />
            <AboutModal />
          </ModalProvider>
        </SettingsProvider>
      );
    });

    await user.click(screen.getByText("Open About Modal"));
    await user.click(screen.getByRole("button", { name: /İletişim & Randevu/i }));

    // Submit empty form -> validation error
    await user.click(screen.getByRole("button", { name: /Mesajı Gönder/i }));
    expect(screen.getByRole("alert")).toHaveTextContent("Lütfen adınızı ve soyadınızı girin.");

    // Fill valid fields (including required phone)
    await user.type(screen.getByLabelText(/Ad Soyad/i), "Mehmet Demir");
    await user.type(screen.getByLabelText(/E-Posta/i), "mehmet@example.com");
    await user.type(screen.getByLabelText(/Telefon/i), "0555 111 22 33");
    await user.type(screen.getByLabelText(/Konu/i), "Villa Projesi");
    await user.type(
      screen.getByLabelText(/Mesajınız/i),
      "Bodrum'daki arsamız için mimari proje teklifi almak istiyoruz."
    );

    await user.click(screen.getByRole("button", { name: /Mesajı Gönder/i }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Mesajınız başarıyla iletildi");
    });

    const savedMessages = await getContactMessages();
    expect(savedMessages).toHaveLength(1);
    expect(savedMessages[0].name).toBe("Mehmet Demir");
    expect(savedMessages[0].email).toBe("mehmet@example.com");
    expect(savedMessages[0].phone).toBe("0555 111 22 33");
    expect(savedMessages[0].is_read).toBe(false);
  });
});
