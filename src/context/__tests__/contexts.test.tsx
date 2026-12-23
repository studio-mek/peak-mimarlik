import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, act, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("@/lib/supabase/client", () => ({
  supabase: null,
  isSupabaseConfigured: false,
}));

import { ModalProvider, useModal } from "../modal-context";
import { SettingsProvider, useSiteSettings } from "../settings-context";
import { INITIAL_PROJECTS, INITIAL_SITE_SETTINGS } from "@/lib/mock-data";

function ModalConsumer() {
  const { isAboutOpen, openAbout, closeAbout, selectedProject, openProject, closeProject } =
    useModal();

  return (
    <div>
      <span data-testid="about-state">{isAboutOpen ? "open" : "closed"}</span>
      <span data-testid="project-state">{selectedProject ? selectedProject.slug : "none"}</span>
      <button onClick={openAbout}>Open About</button>
      <button onClick={closeAbout}>Close About</button>
      <button onClick={() => openProject(INITIAL_PROJECTS[0])}>Open Project</button>
      <button onClick={closeProject}>Close Project</button>
    </div>
  );
}

function SettingsConsumer() {
  const { settings, updateSettings, isLoading } = useSiteSettings();
  return (
    <div>
      <span data-testid="loading-state">{isLoading ? "loading" : "ready"}</span>
      <span data-testid="company-name">{settings.brand_name_main}</span>
      <button
        onClick={() => updateSettings({ ...settings, brand_name_main: "UPDATED ARCH" })}
      >
        Update Name
      </button>
    </div>
  );
}

describe("ModalContext", () => {
  it("opens and closes About and Project modals mutually exclusively", async () => {
    const user = userEvent.setup();
    render(
      <ModalProvider>
        <ModalConsumer />
      </ModalProvider>
    );

    expect(screen.getByTestId("about-state")).toHaveTextContent("closed");
    expect(screen.getByTestId("project-state")).toHaveTextContent("none");

    await user.click(screen.getByText("Open About"));
    expect(screen.getByTestId("about-state")).toHaveTextContent("open");

    await user.click(screen.getByText("Open Project"));
    expect(screen.getByTestId("about-state")).toHaveTextContent("closed");
    expect(screen.getByTestId("project-state")).toHaveTextContent(INITIAL_PROJECTS[0].slug);
    expect(window.location.search).toContain(`proje=${INITIAL_PROJECTS[0].slug}`);

    await user.click(screen.getByText("Close Project"));
    expect(screen.getByTestId("project-state")).toHaveTextContent("none");
    expect(window.location.search).not.toContain("proje=");
  });

  it("auto-opens project modal when initialized with ?proje=<slug>", async () => {
    const targetSlug = INITIAL_PROJECTS[0].slug;
    window.history.pushState({}, "", `/?proje=${targetSlug}`);

    render(
      <ModalProvider>
        <ModalConsumer />
      </ModalProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("project-state")).toHaveTextContent(targetSlug);
    });

    window.history.pushState({}, "", "/");
  });

  it("throws when useModal is used outside ModalProvider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<ModalConsumer />)).toThrow("useModal must be used within a ModalProvider");
    spy.mockRestore();
  });
});

describe("SettingsContext", () => {
  it("loads initial settings and persists updates", async () => {
    const user = userEvent.setup();
    render(
      <SettingsProvider>
        <SettingsConsumer />
      </SettingsProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("loading-state")).toHaveTextContent("ready");
    });

    expect(screen.getByTestId("company-name")).toHaveTextContent(
      INITIAL_SITE_SETTINGS.brand_name_main
    );

    await act(async () => {
      await user.click(screen.getByText("Update Name"));
    });

    expect(screen.getByTestId("company-name")).toHaveTextContent("UPDATED ARCH");
  });

  it("throws when useSiteSettings is used outside SettingsProvider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<SettingsConsumer />)).toThrow(
      "useSiteSettings must be used within a SettingsProvider"
    );
    spy.mockRestore();
  });
});
