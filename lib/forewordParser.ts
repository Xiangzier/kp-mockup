export interface ForewordElement {
  type: "heading" | "quote" | "paragraph";
  content: string;
}

/**
 * Parse foreword markdown-like content into structured elements.
 * - Lines starting with ## or ### become headings
 * - Lines starting with > become blockquotes
 * - Everything else is a paragraph
 * - Inline [^N] markers become <sup data-footnote="N">N</sup>
 */
export function parseForeword(content: string): ForewordElement[] {
  const blocks = content.split(/\n\n+/).filter((b) => b.trim());

  return blocks.map((block) => {
    const trimmed = block.trim();

    // Heading
    if (trimmed.startsWith("##")) {
      const text = trimmed.replace(/^#+\s*/, "");
      return { type: "heading" as const, content: text };
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const text = trimmed
        .split("\n")
        .map((line) => line.replace(/^>\s?/, ""))
        .join(" ");
      return { type: "quote" as const, content: inlineFootnotes(text) };
    }

    // Paragraph
    return { type: "paragraph" as const, content: inlineFootnotes(trimmed) };
  });
}

function inlineFootnotes(text: string): string {
  return text.replace(
    /\[\^(\d+)\]/g,
    '<sup data-footnote="$1" style="cursor:pointer">$1</sup>'
  );
}
