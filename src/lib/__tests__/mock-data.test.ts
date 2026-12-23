import { describe, it, expect } from "vitest";
import { INITIAL_PROJECTS, INITIAL_SITE_SETTINGS } from "../mock-data";

describe("mock-data integrity", () => {
  it("contains valid projects with unique IDs and slugs", () => {
    expect(INITIAL_PROJECTS.length).toBeGreaterThan(0);

    const ids = new Set<string>();
    const slugs = new Set<string>();

    for (const project of INITIAL_PROJECTS) {
      expect(project.id).toBeTruthy();
      expect(project.title).toBeTruthy();
      expect(project.slug).toBeTruthy();
      expect(project.category).toBeTruthy();
      expect(project.cover_image).toMatch(/^https?:\/\//);
      expect(Array.isArray(project.gallery)).toBe(true);
      expect(Array.isArray(project.services)).toBe(true);

      expect(ids.has(project.id)).toBe(false);
      expect(slugs.has(project.slug)).toBe(false);
      ids.add(project.id);
      slugs.add(project.slug);
    }
  });

  it("has at least one featured project", () => {
    const featured = INITIAL_PROJECTS.filter((p) => p.is_featured);
    expect(featured.length).toBeGreaterThan(0);
  });

  it("provides complete initial site settings", () => {
    expect(INITIAL_SITE_SETTINGS.brand_name_main).toBeTruthy();
    expect(INITIAL_SITE_SETTINGS.contact_email).toContain("@");
    expect(INITIAL_SITE_SETTINGS.contact_phone).toBeTruthy();
    expect(INITIAL_SITE_SETTINGS.hero_title_html).toBeTruthy();
    expect(Array.isArray(INITIAL_SITE_SETTINGS.services)).toBe(true);
    expect(INITIAL_SITE_SETTINGS.services.length).toBeGreaterThan(0);
  });
});
