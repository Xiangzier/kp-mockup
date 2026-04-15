"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import {
  type ContentLanguage,
  type SecondaryLanguage,
  type ScriptureSegment,
  type Footnote,
  type GlossaryItem,
  getSegmentText,
  isTibetanLanguage,
} from "@/data/reader-scriptures";
import { type BackgroundMode, type ParallelLayout } from "@/components/reader/ReaderSettings";
import { addInterScriptSpacing } from "@/lib/textUtils";

interface ParallelTextSegmentProps {
  segment: ScriptureSegment;
  mainLanguage: ContentLanguage;
  secondaryLanguage: SecondaryLanguage;
  parallelLayout: ParallelLayout;
  customStyle: string;
  isHighlighted: boolean;
  onClick: () => void;
  backgroundMode: BackgroundMode;
  onFootnoteClick?: (footnote: Footnote) => void;
  glossary?: GlossaryItem[];
  onGlossaryClick?: (item: GlossaryItem) => void;
}

const getHighlightStyle = (mode: BackgroundMode) => {
  switch (mode) {
    case "sepia":
      return "bg-[#E5DFD3]/60";
    case "dark":
      return "bg-[#333]/60";
    default:
      return "bg-[#F6DB3C]/30";
  }
};

const getNumberStyle = (mode: BackgroundMode) => {
  switch (mode) {
    case "sepia":
      return "text-[#B8A88A]";
    case "dark":
      return "text-[#555]";
    default:
      return "text-[#C0C0C0]";
  }
};

const getFootnoteStyle = (mode: BackgroundMode) => {
  switch (mode) {
    case "sepia":
      return {
        underline: "decoration-[#B8A88A]",
        marker: "text-[#8B7355] hover:text-[#5C4B37]",
      };
    case "dark":
      return {
        underline: "decoration-[#555]",
        marker: "text-[#888] hover:text-[#CCC]",
      };
    default:
      return {
        underline: "decoration-[#C0C0C0]",
        marker: "text-[#888] hover:text-[#353432]",
      };
  }
};

const SegmentNumber = ({ id, mode }: { id: number; mode: BackgroundMode }) => (
  <span className={cn("text-xs font-sans mr-1.5 select-none", getNumberStyle(mode))}>
    {id}
  </span>
);

const getLangAttr = (language: ContentLanguage | SecondaryLanguage): string | undefined => {
  switch (language) {
    case "zh_hant_classical":
    case "zh_hant_modern":
      return "zh-Hant";
    case "zh_hans_modern":
      return "zh-Hans";
    case "tibetan":
      return "bo";
    default:
      return undefined;
  }
};

const tibetanFontClass = "font-['Noto_Serif_Tibetan',serif]";

const getSerifFont = (language: ContentLanguage | SecondaryLanguage): string | undefined => {
  switch (language) {
    case "zh_hans_modern":
      return "var(--font-serif-sc), var(--font-serif-tibetan), serif";
    case "zh_hant_classical":
    case "zh_hant_modern":
      return "var(--font-serif-tc), var(--font-serif-tibetan), serif";
    default:
      return undefined;
  }
};

interface TextWithFootnotesAndGlossaryProps {
  text: string;
  footnotes?: Footnote[];
  glossary?: GlossaryItem[];
  mode: BackgroundMode;
  onFootnoteClick?: (footnote: Footnote) => void;
  onGlossaryClick?: (item: GlossaryItem) => void;
}

const TextWithFootnotesAndGlossary = ({
  text,
  footnotes,
  glossary,
  mode,
  onFootnoteClick,
  onGlossaryClick,
}: TextWithFootnotesAndGlossaryProps) => {
  // Apply inter-script spacing (CJK ↔ Latin/Tibetan) for mixed-script text
  const processedText = addInterScriptSpacing(text);
  const footnoteStyles = getFootnoteStyle(mode);
  const glossaryMap = new Map(glossary?.map((item) => [item.term, item]) || []);
  const glossaryTerms = glossary?.map((item) => item.term) || [];

  const renderTextWithGlossary = (inputText: string) => {
    if (glossaryTerms.length === 0) return inputText;

    const escapedTerms = glossaryTerms.map((term) =>
      term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    );
    const pattern = new RegExp(`(${escapedTerms.join("|")})`, "g");
    const parts = inputText.split(pattern);

    return parts.map((part, index) => {
      const glossaryItem = glossaryMap.get(part);
      if (glossaryItem) {
        return (
          <span
            key={index}
            className={cn(
              "underline decoration-dotted decoration-1 underline-offset-4 cursor-pointer transition-colors",
              footnoteStyles.underline,
              "hover:opacity-70"
            )}
            onClick={(e) => {
              e.stopPropagation();
              onGlossaryClick?.(glossaryItem);
            }}
          >
            {part}
          </span>
        );
      }
      return part;
    });
  };

  if (footnotes && footnotes.length > 0) {
    return (
      <>
        <span
          className="cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            if (footnotes[0]) onFootnoteClick?.(footnotes[0]);
          }}
        >
          {renderTextWithGlossary(processedText)}
        </span>
        {footnotes.map((footnote) => (
          <span
            key={footnote.marker}
            onClick={(e) => {
              e.stopPropagation();
              onFootnoteClick?.(footnote);
            }}
            className={cn(
              "cursor-pointer font-sans text-[0.85em] ml-0.5 transition-colors",
              footnoteStyles.marker
            )}
          >
            [{footnote.marker}]
          </span>
        ))}
      </>
    );
  }

  return <>{renderTextWithLineBreaks(processedText, renderTextWithGlossary)}</>;
};

/** Split text on newlines and insert <br> elements */
const renderTextWithLineBreaks = (
  text: string,
  renderFn: (t: string) => React.ReactNode
): React.ReactNode => {
  const lines = text.split("\n");
  if (lines.length === 1) return renderFn(text);
  return lines.map((line, i) => (
    <span key={i}>
      {i > 0 && <br />}
      {renderFn(line)}
    </span>
  ));
};

export const ParallelTextSegment = forwardRef<HTMLDivElement, ParallelTextSegmentProps>(
  ({ segment, mainLanguage, secondaryLanguage, parallelLayout, customStyle, isHighlighted, onClick, backgroundMode, onFootnoteClick, glossary, onGlossaryClick }, ref) => {
    const highlightStyle = getHighlightStyle(backgroundMode);
    const mainText = getSegmentText(segment, mainLanguage);
    const mainIsTibetan = isTibetanLanguage(mainLanguage);

    // Single language mode
    if (secondaryLanguage === "off") {
      return (
        <p
          ref={ref as React.Ref<HTMLParagraphElement>}
          data-segment-id={segment.id}
          className={cn(customStyle, mainIsTibetan && tibetanFontClass)}
          lang={getLangAttr(mainLanguage)}
          style={getSerifFont(mainLanguage) ? { fontFamily: getSerifFont(mainLanguage) } : undefined}
        >
          <TextWithFootnotesAndGlossary
            text={mainText || ""}
            footnotes={segment.footnotes}
            glossary={glossary}
            mode={backgroundMode}
            onFootnoteClick={onFootnoteClick}
            onGlossaryClick={onGlossaryClick}
          />
        </p>
      );
    }

    // Parallel mode
    const secondaryText = getSegmentText(segment, secondaryLanguage as ContentLanguage);
    const secondaryIsTibetan = isTibetanLanguage(secondaryLanguage);

    const isSideBySide = parallelLayout === "side-by-side";

    return (
      <div
        ref={ref}
        data-segment-id={segment.id}
        onClick={onClick}
        className={cn(
          "cursor-pointer rounded-lg transition-colors duration-200 -mx-3 px-3 py-2",
          isHighlighted && highlightStyle,
          isSideBySide
            ? "md:grid md:grid-cols-2 md:gap-6 flex flex-col gap-2"
            : "flex flex-col gap-2"
        )}
      >
        {/* Main language */}
        <p
          className={cn(customStyle, "!mb-0", "md:text-left", mainIsTibetan && tibetanFontClass)}
          lang={getLangAttr(mainLanguage)}
          style={getSerifFont(mainLanguage) ? { fontFamily: getSerifFont(mainLanguage) } : undefined}
        >
          <SegmentNumber id={segment.id} mode={backgroundMode} />
          <TextWithFootnotesAndGlossary
            text={mainText || ""}
            footnotes={segment.footnotes}
            glossary={glossary}
            mode={backgroundMode}
            onFootnoteClick={onFootnoteClick}
            onGlossaryClick={onGlossaryClick}
          />
        </p>
        {/* Secondary language */}
        <p
          className={cn(customStyle, "!mb-0", "md:text-left", secondaryIsTibetan && tibetanFontClass)}
          lang={getLangAttr(secondaryLanguage)}
          style={getSerifFont(secondaryLanguage) ? { fontFamily: getSerifFont(secondaryLanguage) } : undefined}
        >
          <SegmentNumber id={segment.id} mode={backgroundMode} />
          {renderTextWithLineBreaks(secondaryText || "", (t) => t)}
        </p>
      </div>
    );
  }
);

ParallelTextSegment.displayName = "ParallelTextSegment";
