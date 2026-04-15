"use client";

import { useCallback } from "react";
import { parseForeword, type ForewordElement } from "@/lib/forewordParser";
import type { Footnote } from "@/data/reader-scriptures";
import type { BackgroundMode } from "@/components/reader/ReaderSettings";
import { cn } from "@/lib/utils";
import { addInterScriptSpacingToHtml } from "@/lib/textUtils";

interface ForewordSectionProps {
  content: string;
  footnotes?: Footnote[];
  backgroundMode: BackgroundMode;
  onFootnoteClick?: (footnote: Footnote) => void;
}

export function ForewordSection({ content, footnotes = [], backgroundMode, onFootnoteClick }: ForewordSectionProps) {
  const elements = parseForeword(content);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "SUP" && target.dataset.footnote) {
        const marker = target.dataset.footnote;
        const fn = footnotes.find((f) => f.marker === marker);
        if (fn && onFootnoteClick) {
          onFootnoteClick(fn);
        }
      }
    },
    [footnotes, onFootnoteClick]
  );

  if (elements.length === 0) return null;

  const quoteStyle = cn(
    "border-l-3 pl-5 my-4",
    backgroundMode === "sepia"
      ? "border-[#C4B9A5] text-[#7A6B57]"
      : backgroundMode === "dark"
        ? "border-[#555] text-[#BBB]"
        : "border-[#D4D4D4] text-[#666]"
  );

  const supStyle = cn(
    "cursor-pointer underline decoration-dotted",
    backgroundMode === "sepia"
      ? "text-[#8B6914]"
      : backgroundMode === "dark"
        ? "text-[#8CB4FF]"
        : "text-[#4A6FA5]"
  );

  return (
    <section className="mb-10" onClick={handleClick} aria-label="題解">
      <h2 className="text-lg font-semibold text-center mb-6 !leading-[inherit]">題解</h2>
      {elements.map((el, i) => (
        <ForewordElement key={i} element={el} quoteStyle={quoteStyle} supStyle={supStyle} />
      ))}

      {/* Visual separator between foreword and main text */}
      <div className="flex items-center justify-center mt-10 mb-2 gap-3">
        <span
          className={cn(
            "block h-px flex-1 max-w-[80px]",
            backgroundMode === "sepia" ? "bg-[#D4C9B5]" : backgroundMode === "dark" ? "bg-[#444]" : "bg-[#E0E0E0]"
          )}
        />
        <span
          className={cn(
            "text-xs tracking-widest",
            backgroundMode === "sepia" ? "text-[#B0A08C]" : backgroundMode === "dark" ? "text-[#555]" : "text-[#CCC]"
          )}
        >
          ◆
        </span>
        <span
          className={cn(
            "block h-px flex-1 max-w-[80px]",
            backgroundMode === "sepia" ? "bg-[#D4C9B5]" : backgroundMode === "dark" ? "bg-[#444]" : "bg-[#E0E0E0]"
          )}
        />
      </div>
    </section>
  );
}

function ForewordElement({
  element,
  quoteStyle,
  supStyle,
}: {
  element: ForewordElement;
  quoteStyle: string;
  supStyle: string;
}) {
  // Inject sup styling via a wrapper that adds the class
  const htmlWithSupStyle = element.content.replace(
    /<sup /g,
    `<sup class="${supStyle}" `
  );

  // Apply inter-script spacing (CJK ↔ Latin/Tibetan thin space insertion)
  const processedHtml = addInterScriptSpacingToHtml(htmlWithSupStyle);

  switch (element.type) {
    case "heading":
      return (
        <h3 className="text-lg font-semibold mb-4 mt-6 first:mt-0 !leading-[inherit]">
          {element.content}
        </h3>
      );
    case "quote":
      return (
        <blockquote
          className={quoteStyle}
          style={{ fontFamily: "var(--font-kai)" }}
          dangerouslySetInnerHTML={{ __html: processedHtml }}
        />
      );
    case "paragraph":
      return (
        <p
          className="mb-4"
          dangerouslySetInnerHTML={{ __html: processedHtml }}
        />
      );
  }
}
