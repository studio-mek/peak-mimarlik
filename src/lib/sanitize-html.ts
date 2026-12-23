const ALLOWED_TAGS = new Set(["br", "b", "strong", "i", "em", "span"]);

/**
 * Sanitizes limited inline HTML for hero titles.
 * Only allows safe formatting tags (br, b, strong, i, em, span) and safe class attributes.
 * Strips script/style/iframe blocks, event handlers, and all disallowed tags/attributes.
 */
export function sanitizeHeroHtml(input: string): string {
  if (!input) return "";

  // Remove dangerous block elements along with their inner content
  const withoutDangerousBlocks = input.replace(
    /<(script|style|iframe|object|embed|svg|math)[^>]*>[\s\S]*?<\/\1>/gi,
    ""
  );

  // Process remaining tags against strict allowlist
  return withoutDangerousBlocks.replace(
    /<\/?([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g,
    (match, rawTag: string, rawAttrs: string) => {
      const tag = rawTag.toLowerCase();
      if (!ALLOWED_TAGS.has(tag)) {
        return "";
      }

      const isClosing = match.startsWith("</");
      if (isClosing) {
        return tag === "br" ? "" : `</${tag}>`;
      }

      // Extract only a safe class attribute if present
      const classMatch = rawAttrs.match(/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
      const rawClass = classMatch ? (classMatch[1] ?? classMatch[2] ?? "") : "";
      const safeClass = rawClass.replace(/[^a-zA-Z0-9_\-:\s/[\]]/g, "").trim();

      if (tag === "br") {
        return safeClass ? `<br class="${safeClass}" />` : "<br />";
      }

      return safeClass ? `<${tag} class="${safeClass}">` : `<${tag}>`;
    }
  );
}
