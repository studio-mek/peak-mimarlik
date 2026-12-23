import { describe, it, expect, vi } from "vitest";

vi.mock("../supabase/client", () => ({
  supabase: null,
  isSupabaseConfigured: false,
}));

import {
  getProjects,
  getProjectBySlug,
  getFeaturedProjects,
  saveProject,
  deleteProject,
  resetProjectsToInitial,
  getSiteSettings,
  saveSiteSettings,
  submitContactMessage,
  getContactMessages,
  markContactMessageRead,
  deleteContactMessage,
} from "../data-service";
import { INITIAL_PROJECTS, INITIAL_SITE_SETTINGS } from "../mock-data";

describe("data-service (local fallback mode)", () => {
  it("returns initial projects when localStorage is empty", async () => {
    const projects = await getProjects();
    expect(projects.length).toBe(INITIAL_PROJECTS.length);
    expect(projects[0].id).toBe(INITIAL_PROJECTS[0].id);
  });

  it("finds a project by slug and returns null for unknown slug", async () => {
    const first = INITIAL_PROJECTS[0];
    const found = await getProjectBySlug(first.slug);
    expect(found?.id).toBe(first.id);

    const missing = await getProjectBySlug("non-existent-project-slug");
    expect(missing).toBeNull();
  });

  it("returns only featured projects", async () => {
    const featured = await getFeaturedProjects();
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((p) => p.is_featured)).toBe(true);
  });

  it("creates, updates, deletes, and resets projects", async () => {
    const created = await saveProject({
      title: "Test Villa",
      slug: "test-villa",
      category: "Konut",
      location: "İzmir",
    });
    expect(created.id).toBeTruthy();
    expect(created.title).toBe("Test Villa");

    let projects = await getProjects();
    expect(projects.some((p) => p.id === created.id)).toBe(true);

    const updated = await saveProject({
      id: created.id,
      title: "Test Villa Updated",
    });
    expect(updated.title).toBe("Test Villa Updated");

    const deleted = await deleteProject(created.id);
    expect(deleted).toBe(true);

    projects = await getProjects();
    expect(projects.some((p) => p.id === created.id)).toBe(false);

    await resetProjectsToInitial();
    const resetList = await getProjects();
    expect(resetList.length).toBe(INITIAL_PROJECTS.length);
  });

  it("loads and saves site settings", async () => {
    const initial = await getSiteSettings();
    expect(initial.brand_name_main).toBe(INITIAL_SITE_SETTINGS.brand_name_main);

    const modified = { ...initial, brand_name_main: "PEAK MİMARLIK" };
    await saveSiteSettings(modified);

    const reloaded = await getSiteSettings();
    expect(reloaded.brand_name_main).toBe("PEAK MİMARLIK");
  });

  it("submits and retrieves contact messages", async () => {
    const initialMessages = await getContactMessages();
    expect(initialMessages).toEqual([]);

    const ok = await submitContactMessage({
      name: "Ayşe Yılmaz",
      email: "ayse@example.com",
      phone: "0555 123 45 67",
      subject: "Yeni Proje",
      message: "Villa tasarımı hakkında bilgi almak istiyorum.",
    });
    expect(ok).toBe(true);

    const messages = await getContactMessages();
    expect(messages).toHaveLength(1);
    expect(messages[0].name).toBe("Ayşe Yılmaz");
    expect(messages[0].email).toBe("ayse@example.com");
    expect(messages[0].is_read).toBe(false);

    await markContactMessageRead(messages[0].id!);
    const afterRead = await getContactMessages();
    expect(afterRead[0].is_read).toBe(true);

    await deleteContactMessage(messages[0].id!);
    const afterDelete = await getContactMessages();
    expect(afterDelete).toHaveLength(0);
  });
});
