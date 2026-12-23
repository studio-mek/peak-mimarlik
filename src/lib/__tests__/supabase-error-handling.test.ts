import { describe, it, expect, vi, beforeEach } from "vitest";

const mockUpload = vi.fn();
const mockGetPublicUrl = vi.fn();
const mockFrom = vi.fn();

vi.mock("../supabase/client", () => ({
  isSupabaseConfigured: true,
  supabase: {
    storage: {
      from: () => ({
        upload: mockUpload,
        getPublicUrl: mockGetPublicUrl,
      }),
    },
    from: (...args: unknown[]) => mockFrom(...args),
  },
}));

import { uploadImageFile } from "../upload-service";
import {
  getProjects,
  saveProject,
  saveSiteSettings,
  submitContactMessage,
} from "../data-service";
import { INITIAL_SITE_SETTINGS } from "../mock-data";

describe("Supabase-configured error and empty-list handling", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("uploadImageFile throws on Supabase Storage error instead of falling back to Base64", async () => {
    mockUpload.mockResolvedValue({
      data: null,
      error: { message: "Bucket not found" },
    });

    const smallImage = new File(["bytes"], "render.jpg", { type: "image/jpeg" });
    await expect(uploadImageFile(smallImage)).rejects.toThrow("Bucket not found");
  });

  it("getProjects returns empty array when Supabase returns [] without falling back to mock data", async () => {
    mockFrom.mockReturnValue({
      select: () => ({
        order: () => ({
          order: () => Promise.resolve({ data: [], error: null }),
        }),
      }),
    });

    const projects = await getProjects();
    expect(projects).toEqual([]);
  });

  it("saveProject throws on Supabase insert error", async () => {
    mockFrom.mockImplementation(() => ({
      select: () => ({
        order: () => ({
          order: () => Promise.resolve({ data: [], error: null }),
        }),
      }),
      insert: () => ({
        select: () => ({
          single: () =>
            Promise.resolve({
              data: null,
              error: { message: "duplicate key value violates unique constraint" },
            }),
        }),
      }),
    }));

    await expect(
      saveProject({ title: "Duplicate Slug", slug: "dup-slug" })
    ).rejects.toThrow("duplicate key value violates unique constraint");
  });

  it("saveSiteSettings throws on Supabase upsert error", async () => {
    mockFrom.mockReturnValue({
      upsert: () =>
        Promise.resolve({
          error: { message: "RLS policy violation" },
        }),
    });

    await expect(saveSiteSettings(INITIAL_SITE_SETTINGS)).rejects.toThrow(
      "RLS policy violation"
    );
  });

  it("submitContactMessage throws on Supabase insert error", async () => {
    mockFrom.mockReturnValue({
      insert: () =>
        Promise.resolve({
          error: { message: "Network error" },
        }),
    });

    await expect(
      submitContactMessage({
        name: "Test User",
        email: "test@example.com",
        message: "Merhaba, proje hakkında bilgi almak istiyorum.",
      })
    ).rejects.toThrow("Network error");
  });
});
