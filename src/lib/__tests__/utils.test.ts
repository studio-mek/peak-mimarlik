import { describe, it, expect } from "vitest";
import { cn, slugify, formatArea } from "../utils";

describe("utils", () => {
  describe("cn", () => {
    it("merges class names and resolves Tailwind conflicts", () => {
      expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
      expect(cn("text-sm", false && "hidden", "font-bold")).toBe("text-sm font-bold");
    });
  });

  describe("slugify", () => {
    it("converts Turkish characters to ASCII equivalents", () => {
      expect(slugify("Çağdaş Şehir İçi Örnek Üretim")).toBe("cagdas-sehir-ici-ornek-uretim");
      expect(slugify("IĞDIR GÖLÜ")).toBe("igdir-golu");
    });

    it("strips special characters and collapses separators", () => {
      expect(slugify("  Villa Monolit! (2025) — İstanbul  ")).toBe("villa-monolit-2025-istanbul");
      expect(slugify("a___b   c---d")).toBe("a-b-c-d");
    });
  });

  describe("formatArea", () => {
    it("returns empty string for empty input", () => {
      expect(formatArea("")).toBe("");
    });

    it("appends m² when unit is missing", () => {
      expect(formatArea("450")).toBe("450 m²");
    });

    it("preserves value when unit already includes m", () => {
      expect(formatArea("450 m²")).toBe("450 m²");
      expect(formatArea("1200 M2")).toBe("1200 M2");
    });
  });
});
