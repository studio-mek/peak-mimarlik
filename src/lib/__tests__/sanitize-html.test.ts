import { describe, it, expect } from "vitest";
import { sanitizeHeroHtml, sanitizeHref } from "../sanitize-html";

describe("sanitizeHeroHtml", () => {
  it("preserves safe formatting tags and class attributes", () => {
    const input =
      "Yalın formlar, <br class='hidden sm:inline' /><b class='font-bold italic'>zamansız mekânlar</b>";
    const result = sanitizeHeroHtml(input);
    expect(result).toContain('<br class="hidden sm:inline" />');
    expect(result).toContain('<b class="font-bold italic">zamansız mekânlar</b>');
  });

  it("strips script, iframe, comments, noscript, and event handlers", () => {
    const input =
      '<!-- secret --><script>alert(1)</script><noscript><img src=x></noscript><b onclick="alert(2)" class="text-black">Safe</b><iframe src="https://evil.com"></iframe>';
    const result = sanitizeHeroHtml(input);
    expect(result).not.toContain("secret");
    expect(result).not.toContain("<script");
    expect(result).not.toContain("noscript");
    expect(result).not.toContain("alert");
    expect(result).not.toContain("<iframe");
    expect(result).not.toContain("onclick");
    expect(result).toBe('<b class="text-black">Safe</b>');
  });
});

describe("sanitizeHref", () => {
  it("allows http, https, and safe relative paths", () => {
    expect(sanitizeHref("https://instagram.com/peakmimarlik")).toBe(
      "https://instagram.com/peakmimarlik"
    );
    expect(sanitizeHref("http://example.com")).toBe("http://example.com/");
    expect(sanitizeHref("/projeler")).toBe("/projeler");
  });

  it("rejects javascript:, data:, protocol-relative, and invalid URLs", () => {
    expect(sanitizeHref("javascript:alert(1)")).toBeNull();
    expect(sanitizeHref("  JAVASCRIPT:alert(1) ")).toBeNull();
    expect(sanitizeHref("data:text/html,<script>alert(1)</script>")).toBeNull();
    expect(sanitizeHref("//evil.com")).toBeNull();
    expect(sanitizeHref("")).toBeNull();
  });
});
