import { describe, it, expect } from "vitest";
import { sanitizeHeroHtml } from "../sanitize-html";

describe("sanitizeHeroHtml", () => {
  it("preserves safe formatting tags and class attributes", () => {
    const input =
      "Yalın formlar, <br class='hidden sm:inline' /><b class='font-bold italic'>zamansız mekânlar</b>";
    const result = sanitizeHeroHtml(input);
    expect(result).toContain('<br class="hidden sm:inline" />');
    expect(result).toContain('<b class="font-bold italic">zamansız mekânlar</b>');
  });

  it("strips script, iframe, and event handlers", () => {
    const input =
      '<script>alert(1)</script><b onclick="alert(2)" class="text-black">Safe</b><iframe src="https://evil.com"></iframe>';
    const result = sanitizeHeroHtml(input);
    expect(result).not.toContain("<script");
    expect(result).not.toContain("alert");
    expect(result).not.toContain("<iframe");
    expect(result).not.toContain("onclick");
    expect(result).toBe('<b class="text-black">Safe</b>');
  });
});
