import { describe, it, expect, vi } from "vitest";

vi.mock("../supabase/client", () => ({
  supabase: null,
  isSupabaseConfigured: false,
}));

import {
  uploadImageFile,
  MAX_IMAGE_SIZE_BYTES,
  IMAGE_TOO_LARGE_ERROR,
} from "../upload-service";

describe("uploadImageFile", () => {
  it("rejects non-image files", async () => {
    const pdfFile = new File(["dummy"], "doc.pdf", { type: "application/pdf" });
    await expect(uploadImageFile(pdfFile)).rejects.toThrow(
      "Lütfen geçerli bir görsel dosyası"
    );
  });

  it("rejects SVG uploads to prevent stored XSS", async () => {
    const svgFile = new File(["<svg onload=alert(1)></svg>"], "evil.svg", {
      type: "image/svg+xml",
    });
    await expect(uploadImageFile(svgFile)).rejects.toThrow(
      "Lütfen geçerli bir görsel dosyası"
    );
  });

  it("rejects images larger than MAX_IMAGE_SIZE_BYTES with the custom warning", async () => {
    const bigBuffer = new Uint8Array(MAX_IMAGE_SIZE_BYTES + 1);
    const bigImage = new File([bigBuffer], "huge-render.png", { type: "image/png" });

    await expect(uploadImageFile(bigImage)).rejects.toThrow(IMAGE_TOO_LARGE_ERROR);
  });

  it("accepts valid images within the size limit", async () => {
    const smallImage = new File(["fake-image-bytes"], "villa.jpg", {
      type: "image/jpeg",
    });

    const result = await uploadImageFile(smallImage);
    expect(result).toMatch(/^data:image\/jpeg;base64,/);
  });
});
