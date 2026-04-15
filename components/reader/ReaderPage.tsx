"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Home,
  TableOfContents,
  Download,
  Maximize2,
  BookOpen,
  Menu,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { AudioPlayerButton, AudioMiniBar, useAudioPlayer } from "./AudioPlayer";
import { ReaderSidebar } from "./ReaderSidebar";
import {
  ReaderSettings,
  type BackgroundMode,
  type ParallelLayout,
  type ParagraphStyle,
} from "./ReaderSettings";
import { ParallelTextSegment } from "./ParallelTextSegment";
import { FootnotesPanel, type PanelTab } from "./FootnotesPanel";
import { ForewordSection } from "./ForewordSection";
import { EndOfTextSection } from "./EndOfTextSection";
import { ReadingProgressIndicator } from "./ReadingProgressIndicator";
import { DistractionFreeControls } from "./DistractionFreeControls";
import { LotusTransition } from "./LotusTransition";
import { ReaderSkeleton } from "./LoadingSkeletons";
import { ErrorState } from "./ErrorState";

import { content } from "@/data/content";

import {
  getScripture,
  getDisplayTitle,
  getSegmentText,
  type ContentLanguage,
  type SecondaryLanguage,
  type TOCItem,
  type Footnote,
  type GlossaryItem,
} from "@/data/reader-scriptures";

// ── Helpers ──

const getHtmlLang = (language: ContentLanguage): string => {
  switch (language) {
    case "zh_hant_classical":
    case "zh_hant_modern":
      return "zh-Hant";
    case "zh_hans_modern":
      return "zh-Hans";
    case "tibetan":
      return "bo";
    default:
      return "zh-Hant";
  }
};

// ── Types ──

interface ReaderHeaderTheme {
  bg: string;
  navBg?: string; // nav bar background color (defaults to bg if not set)
  text: string;
  primary: string;
  primaryHover: string;
}

interface ReaderPageProps {
  version: "a" | "b" | "c" | "d";
  homePath: string;
  libraryPath: string;
  headerTheme: ReaderHeaderTheme;
}

// ── Constants ──

const STORAGE_KEY = "kp-reader-settings";

const DEFAULT_SETTINGS = {
  fontSize: 20,
  lineHeight: 1.8,
  backgroundMode: "white" as BackgroundMode,
  mainLanguage: "zh_hant_modern" as ContentLanguage,
  secondaryLanguage: "off" as SecondaryLanguage,
  parallelLayout: "side-by-side" as ParallelLayout,
  paragraphStyle: "modern" as ParagraphStyle,
};

const getBackgroundStyles = (mode: BackgroundMode) => {
  switch (mode) {
    case "sepia":
      return {
        background: "bg-[#f8f1e3]",
        text: "text-[#3d3229]",
        border: "border-[#E5DFD3]",
        header: "bg-[#f8f1e3]/95",
      };
    case "dark":
      return {
        background: "bg-[#121212]",
        text: "text-[#b0b0b0]",
        border: "border-[#333]",
        header: "bg-[#121212]/95",
      };
    default:
      return {
        background: "bg-[#fafafa]",
        text: "text-[#1a1a1a]",
        border: "border-[#E5E5E5]",
        header: "bg-[#fafafa]/95",
      };
  }
};

// ── Component ──

export default function ReaderPage({
  version,
  homePath,
  libraryPath,
  headerTheme,
}: ReaderPageProps) {
  const scripture = getScripture("toh0020");
  const segmentRefs = useRef<Map<number, HTMLElement>>(new Map());
  const articleRef = useRef<HTMLElement>(null);

  // ── UI state ──
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [footnotesPanelOpen, setFootnotesPanelOpen] = useState(false);
  const [activeFootnote, setActiveFootnote] = useState<string | undefined>();
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState<string | undefined>();
  const [panelTab, setPanelTab] = useState<PanelTab>("footnotes");
  const [activeSection, setActiveSection] = useState<string | undefined>();
  const [highlightedSegment, setHighlightedSegment] = useState<number | null>(null);
  const [isDistractionFree, setIsDistractionFree] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // ── Loading states ──
  const [showTransition, setShowTransition] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  // ── Audio player ──
  const {
    audioRef,
    isPlaying,
    isActive: isAudioActive,
    togglePlay: toggleAudio,
    stop: stopAudio,
  } = useAudioPlayer(scripture?.audioUrl);

  // ── Settings with localStorage persistence ──
  const [fontSize, setFontSize] = useState(DEFAULT_SETTINGS.fontSize);
  const [lineHeight, setLineHeight] = useState(DEFAULT_SETTINGS.lineHeight);
  const [backgroundMode, setBackgroundMode] = useState<BackgroundMode>(
    DEFAULT_SETTINGS.backgroundMode
  );
  const [mainLanguage, setMainLanguage] = useState<ContentLanguage>(
    DEFAULT_SETTINGS.mainLanguage
  );
  const [secondaryLanguage, setSecondaryLanguage] = useState<SecondaryLanguage>(
    DEFAULT_SETTINGS.secondaryLanguage
  );
  const [parallelLayout, setParallelLayout] = useState<ParallelLayout>(
    DEFAULT_SETTINGS.parallelLayout
  );
  const [paragraphStyle, setParagraphStyle] = useState<ParagraphStyle>(
    DEFAULT_SETTINGS.paragraphStyle
  );

  // Load settings from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.fontSize) setFontSize(parsed.fontSize);
        if (parsed.lineHeight) setLineHeight(parsed.lineHeight);
        if (parsed.backgroundMode) setBackgroundMode(parsed.backgroundMode);
        if (parsed.mainLanguage) setMainLanguage(parsed.mainLanguage);
        if (parsed.secondaryLanguage) setSecondaryLanguage(parsed.secondaryLanguage);
        if (parsed.parallelLayout) setParallelLayout(parsed.parallelLayout);
        if (parsed.paragraphStyle) setParagraphStyle(parsed.paragraphStyle);
      }
    } catch {
      // ignore
    }
  }, []);

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        fontSize,
        lineHeight,
        backgroundMode,
        mainLanguage,
        secondaryLanguage,
        parallelLayout,
        paragraphStyle,
      })
    );
  }, [fontSize, lineHeight, backgroundMode, mainLanguage, secondaryLanguage, parallelLayout, paragraphStyle]);

  // Close sidebar on mobile resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleTransitionComplete = useCallback(() => {
    setShowTransition(false);
  }, []);

  // ── Distraction-free mode ──
  const enterDistractionFree = useCallback(() => {
    setSidebarOpen(false);
    setFootnotesPanelOpen(false);
    setIsDistractionFree(true);
  }, []);

  const exitDistractionFree = useCallback(() => {
    setIsDistractionFree(false);
  }, []);

  // ── Active section tracking ──
  const updateActiveSection = useCallback(() => {
    if (!scripture) return;
    const headerOffset = 76;
    let currentSection = scripture.toc[0]?.id;
    for (const tocItem of scripture.toc) {
      const element = segmentRefs.current.get(tocItem.segment);
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top <= headerOffset) {
          currentSection = tocItem.id;
        }
      }
    }
    setActiveSection(currentSection);
  }, [scripture]);

  useEffect(() => {
    window.addEventListener("scroll", updateActiveSection);
    updateActiveSection();
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [updateActiveSection]);

  // ── Settings reset ──
  const handleReset = () => {
    setFontSize(DEFAULT_SETTINGS.fontSize);
    setLineHeight(DEFAULT_SETTINGS.lineHeight);
    setBackgroundMode(DEFAULT_SETTINGS.backgroundMode);
    setMainLanguage(DEFAULT_SETTINGS.mainLanguage);
    setSecondaryLanguage(DEFAULT_SETTINGS.secondaryLanguage);
    setParallelLayout(DEFAULT_SETTINGS.parallelLayout);
    setParagraphStyle(DEFAULT_SETTINGS.paragraphStyle);
  };

  // ── Footnotes ──
  const allFootnotes = useMemo(() => {
    if (!scripture) return [];
    const forewordFn = scripture.foreword?.footnotes || [];
    const segmentFn = scripture.segments.flatMap((s) => s.footnotes || []);
    return [...forewordFn, ...segmentFn];
  }, [scripture]);

  const glossary = scripture?.glossary || [];

  const handleFootnoteClick = useCallback((footnote: Footnote) => {
    setActiveFootnote(footnote.marker);
    setActiveGlossaryTerm(undefined);
    setPanelTab("footnotes");
    setFootnotesPanelOpen(true);
    setTimeout(() => {
      document
        .getElementById(`footnote-${footnote.marker}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  }, []);

  const handleGlossaryClick = useCallback((item: GlossaryItem) => {
    setActiveGlossaryTerm(item.term);
    setActiveFootnote(undefined);
    setPanelTab("glossary");
    setFootnotesPanelOpen(true);
    setTimeout(() => {
      document
        .getElementById(`glossary-${item.term}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  }, []);

  // ── TOC click ──
  const handleTocClick = (item: TOCItem) => {
    const element = segmentRefs.current.get(item.segment);
    if (element) {
      const headerOffset = 76;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  // ── Segment styling ──
  const getSegmentStyle = (index: number) => {
    const isTitleBlock = index <= 2; // segments 1-3: Sanskrit title, Tibetan title, Chinese title
    const isHomage = index === 3;
    const isColophon = index === scripture!.segments.length - 1;

    if (isTitleBlock) return "text-center mb-2 !leading-[inherit]";
    if (isHomage) return "text-center opacity-70 mb-8 mt-10";
    if (isColophon) return "text-sm opacity-60 text-center mt-2";
    return "mb-4";
  };

  const handleSegmentClick = (segmentId: number) => {
    setHighlightedSegment(highlightedSegment === segmentId ? null : segmentId);
  };

  const bgStyles = getBackgroundStyles(backgroundMode);

  // ── Lotus transition ──
  if (showTransition && scripture) {
    return (
      <div className={cn("min-h-screen", bgStyles.background)}>
        <LotusTransition
          isActive={showTransition}
          onComplete={handleTransitionComplete}
          backgroundColor={headerTheme.bg}
          textColor={headerTheme.text}
        />
      </div>
    );
  }

  // ── Loading skeleton ──
  if (isLoading) {
    return (
      <div className={cn("min-h-screen", bgStyles.background)}>
        <header className="sticky top-0 z-50 h-14 border-b border-border bg-background/95 backdrop-blur">
          <div className="h-full flex items-center px-4">
            <Link
              href={libraryPath}
              className="flex items-center gap-1.5 h-11 px-3 rounded-md text-foreground hover:bg-muted transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="text-sm font-medium">返回</span>
            </Link>
          </div>
        </header>
        <ReaderSkeleton />
      </div>
    );
  }

  // ── Error state ──
  if (!scripture) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 h-14 border-b border-border bg-background flex items-center px-4">
          <Link
            href={libraryPath}
            className="flex items-center gap-1.5 h-11 px-3 rounded-md text-foreground hover:bg-muted transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-sm font-medium">返回</span>
          </Link>
        </header>
        <ErrorState
          type="404"
          title="找不到此經典"
          message="抱歉，此經典不存在或無法載入。"
        />
      </div>
    );
  }

  const themeClass = backgroundMode === "dark" ? "dark" : "";

  // ── Header button style helper ──
  const headerBtnClass = cn(
    "h-11 min-h-[44px] px-3 gap-1.5",
    backgroundMode === "sepia"
      ? "text-[#3d3229] hover:text-[#2a221b] hover:bg-[#E5DFD3]"
      : backgroundMode === "dark"
        ? "text-[#b0b0b0] hover:text-white hover:bg-[#333]"
        : `hover:bg-[#F0F0F0]`
  );

  const headerBtnStyle =
    backgroundMode === "white"
      ? { color: headerTheme.text }
      : undefined;

  return (
    <div
      className={cn(
        "min-h-screen transition-colors duration-300",
        themeClass,
        bgStyles.background
      )}
    >
      {/* Distraction-free mode controls */}
      {isDistractionFree && (
        <>
          <DistractionFreeControls
            backgroundMode={backgroundMode}
            onExit={exitDistractionFree}
          />
          <ReadingProgressIndicator backgroundMode={backgroundMode} />
        </>
      )}

      {/* ── Site Nav ── */}
      <nav
        className={cn(
          "sticky top-0 z-50 backdrop-blur-lg transition-all duration-300 print:hidden",
          isDistractionFree && "opacity-0 pointer-events-none -translate-y-full"
        )}
        style={{
          backgroundColor: backgroundMode === "white"
            ? `${headerTheme.navBg || headerTheme.bg}CC`
            : undefined,
        }}
      >
        <div
          className={cn(
            backgroundMode !== "white" && bgStyles.header
          )}
        >
          {/* Site-wide nav bar */}
          <div className="hidden md:flex max-w-6xl mx-auto px-6 h-14 items-center justify-between">
            <Link href={homePath} className="flex items-center gap-3">
              <Image src="/logo01.png" alt="Logo" width={32} height={32} />
              <span
                className="text-base font-bold"
                style={{
                  fontFamily: "var(--font-serif-tc)",
                  color: backgroundMode === "white" ? headerTheme.text : (backgroundMode === "dark" ? "#E0E0E0" : "#5C4B37"),
                }}
              >
                {content.orgName}
              </span>
            </Link>
            <div className="flex items-center gap-7">
              {content.nav.map((item) => (
                <Link
                  key={item}
                  href={item === "藏經閣" ? libraryPath : "#"}
                  className="text-sm transition-colors cursor-pointer"
                  style={{
                    fontFamily: "var(--font-source-sans)",
                    color: item === "藏經閣"
                      ? (backgroundMode === "white" ? headerTheme.primary : backgroundMode === "dark" ? "#8CB4FF" : "#8B6914")
                      : (backgroundMode === "white" ? "#6B7280" : backgroundMode === "dark" ? "#888" : "#7A6B57"),
                    fontWeight: item === "藏經閣" ? 600 : 400,
                  }}
                >
                  {item}
                </Link>
              ))}
              <button
                className="px-4 py-1.5 text-white text-sm rounded-md transition-colors"
                style={{
                  backgroundColor: backgroundMode === "white" ? headerTheme.primary : backgroundMode === "dark" ? "#555" : "#8B6914",
                }}
              >
                {content.navCta}
              </button>
            </div>
          </div>

          {/* Mobile: just logo */}
          <div className="md:hidden flex items-center justify-between px-4 h-11">
            <Link href={homePath} className="flex items-center gap-2">
              <Image src="/logo01.png" alt="Logo" width={28} height={28} />
              <span
                className="text-sm font-bold"
                style={{
                  fontFamily: "var(--font-serif-tc)",
                  color: backgroundMode === "white" ? headerTheme.text : (backgroundMode === "dark" ? "#E0E0E0" : "#5C4B37"),
                }}
              >
                {content.orgName}
              </span>
            </Link>
          </div>
        </div>

        {/* Reader toolbar */}
        <div
          className={cn(
            "border-b",
            bgStyles.border,
            backgroundMode !== "white" && bgStyles.header
          )}
        >
          {/* Mobile header */}
          <div className="md:hidden h-12 flex items-center justify-between px-2">
            <div className="flex items-center">
              <Link
                href={libraryPath}
                className={cn(
                  "flex items-center h-10 min-h-[44px] px-3 rounded-md transition-colors",
                  bgStyles.text
                )}
              >
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </div>
            <h1
              className={cn(
                "text-sm font-medium truncate flex-1 text-center px-2",
                bgStyles.text
              )}
            >
              {getDisplayTitle(scripture)}
            </h1>
            <div className="flex items-center">
              <Button
                variant="ghost"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className={cn(headerBtnClass, "w-10 h-10 p-0")}
                style={headerBtnStyle}
              >
                <Menu className="h-4.5 w-4.5" />
              </Button>
              <Button
                variant="ghost"
                onClick={() => setSettingsOpen(true)}
                className={cn(headerBtnClass, "w-10 h-10 p-0")}
                style={headerBtnStyle}
              >
                <Settings className="h-4.5 w-4.5" />
              </Button>
              <Button
                variant="ghost"
                onClick={enterDistractionFree}
                className={cn(headerBtnClass, "w-10 h-10 p-0")}
                style={headerBtnStyle}
              >
                <Maximize2 className="h-4.5 w-4.5" />
              </Button>
            </div>
          </div>

          {/* Desktop header — single compact row */}
          <div className="hidden md:flex h-12 items-center justify-between px-4 gap-4">
            {/* Left: navigation */}
            <div className="flex items-center gap-0.5 shrink-0">
              <Button
                variant="ghost"
                asChild
                className={cn(headerBtnClass, "h-9 px-2.5")}
                style={headerBtnStyle}
              >
                <Link href={libraryPath}>
                  <ArrowLeft className="h-4 w-4" />
                  <span className="text-sm font-medium hidden lg:inline">
                    返回
                  </span>
                </Link>
              </Button>
              <div
                className={cn("w-px h-5 mx-1", backgroundMode === "sepia" ? "bg-[#D4C9B5]" : backgroundMode === "dark" ? "bg-[#444]" : "bg-[#E0E0E0]")}
              />
              <Button
                variant="ghost"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className={cn(headerBtnClass, "h-9 px-2.5")}
                style={headerBtnStyle}
              >
                <TableOfContents className="h-4 w-4" />
                <span className="text-sm font-medium hidden lg:inline">
                  目錄
                </span>
              </Button>
            </div>

            {/* Center: title */}
            <h1
              className={cn(
                "min-w-0 text-sm font-medium text-center leading-snug truncate",
                bgStyles.text
              )}
            >
              {getDisplayTitle(scripture)}
            </h1>

            {/* Right: reader tools */}
            <div className="flex items-center gap-0.5 shrink-0">
              {scripture.audioUrl && (
                <AudioPlayerButton
                  audioUrl={scripture.audioUrl}
                  backgroundMode={backgroundMode}
                  onPlay={toggleAudio}
                  isPlaying={isPlaying}
                />
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className={cn(headerBtnClass, "h-9 px-2.5")}
                    style={headerBtnStyle}
                  >
                    <Download className="h-4 w-4" />
                    <span className="text-sm font-medium hidden xl:inline">
                      下載
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>中文PDF</DropdownMenuItem>
                  <DropdownMenuItem>藏中對照PDF</DropdownMenuItem>
                  <DropdownMenuItem>中文EPUB</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <ReaderSettings
                fontSize={fontSize}
                lineHeight={lineHeight}
                backgroundMode={backgroundMode}
                mainLanguage={mainLanguage}
                secondaryLanguage={secondaryLanguage}
                parallelLayout={parallelLayout}
                availableLanguages={scripture.availableLanguages}
                onFontSizeChange={setFontSize}
                onLineHeightChange={setLineHeight}
                onBackgroundModeChange={setBackgroundMode}
                onMainLanguageChange={setMainLanguage}
                onSecondaryLanguageChange={setSecondaryLanguage}
                onParallelLayoutChange={setParallelLayout}
                paragraphStyle={paragraphStyle}
                onParagraphStyleChange={setParagraphStyle}
                onReset={handleReset}
                open={settingsOpen}
                onOpenChange={setSettingsOpen}
              />
              <div
                className={cn("w-px h-5 mx-1", backgroundMode === "sepia" ? "bg-[#D4C9B5]" : backgroundMode === "dark" ? "bg-[#444]" : "bg-[#E0E0E0]")}
              />
              <Button
                variant="ghost"
                onClick={enterDistractionFree}
                className={cn(headerBtnClass, "h-9 px-2.5")}
                style={headerBtnStyle}
              >
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Sidebar ── */}
      {!isDistractionFree && (
        <ReaderSidebar
          isOpen={sidebarOpen}
          items={scripture.toc}
          activeId={activeSection}
          backgroundMode={backgroundMode}
          onItemClick={handleTocClick}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
      )}

      {/* ── Footnotes & Glossary Panel ── */}
      {!isDistractionFree && (
        <FootnotesPanel
          isOpen={footnotesPanelOpen}
          footnotes={allFootnotes}
          glossary={glossary}
          activeFootnote={activeFootnote}
          activeGlossaryTerm={activeGlossaryTerm}
          backgroundMode={backgroundMode}
          activeTab={panelTab}
          onTabChange={setPanelTab}
          onToggle={() => setFootnotesPanelOpen(!footnotesPanelOpen)}
          onFootnoteClick={(marker) => setActiveFootnote(marker)}
          onGlossaryClick={(term) => setActiveGlossaryTerm(term)}
        />
      )}

      {/* ── Main Content ── */}
      <main
        className={cn(
          "transition-all duration-300 ease-in-out",
          !isDistractionFree && sidebarOpen ? "md:ml-[250px]" : "md:ml-0",
          !isDistractionFree && footnotesPanelOpen ? "md:mr-[300px]" : "md:mr-0"
        )}
      >
        <article
          ref={articleRef}
          className={cn(
            "relative mx-auto transition-all duration-300",
            isDistractionFree
              ? "px-8 sm:px-12 md:px-20 py-16 md:py-24 max-w-[900px]"
              : "px-4 sm:px-6 py-8 md:py-16",
            !isDistractionFree && secondaryLanguage !== "off" && "max-w-[900px]"
          )}
          style={
            !isDistractionFree && secondaryLanguage === "off"
              ? { maxWidth: `${Math.max(fontSize, 14) * 38}px` }
              : undefined
          }
        >
          <div
            className={cn(
              "font-serif scripture-text transition-colors duration-300",
              paragraphStyle === "bookish" && "bookish",
              bgStyles.text
            )}
            lang={getHtmlLang(mainLanguage)}
            style={{
              fontSize: `${Math.max(fontSize, 14)}px`,
              lineHeight: lineHeight,
              fontFamily: mainLanguage === "zh_hans_modern"
                ? "var(--font-serif-sc), var(--font-serif-tibetan), serif"
                : "var(--font-serif-tc), var(--font-serif-tibetan), serif",
            }}
          >
            {/* Foreword */}
            {scripture.foreword &&
              (() => {
                const forewordContent =
                  mainLanguage === "zh_hans_modern"
                    ? scripture.foreword.contentZhHans
                    : scripture.foreword.contentZhHant;
                return forewordContent ? (
                  <ForewordSection
                    content={forewordContent}
                    footnotes={scripture.foreword.footnotes}
                    backgroundMode={backgroundMode}
                    onFootnoteClick={handleFootnoteClick}
                  />
                ) : null;
              })()}

            {/* Scripture segments */}
            {scripture.segments.map((segment, index) => {
              // Skip segments with no text for the current main language
              const mainText = getSegmentText(segment, mainLanguage);
              if (!mainText && secondaryLanguage === "off") return null;
              if (!mainText && !getSegmentText(segment, secondaryLanguage as ContentLanguage)) return null;

              const customStyle = getSegmentStyle(index);

              return (
                <ParallelTextSegment
                  key={segment.id}
                  ref={(el: HTMLDivElement | null) => {
                    if (el) segmentRefs.current.set(segment.id, el);
                  }}
                  segment={segment}
                  mainLanguage={mainLanguage}
                  secondaryLanguage={secondaryLanguage}
                  parallelLayout={parallelLayout}
                  customStyle={customStyle}
                  isHighlighted={highlightedSegment === segment.id}
                  onClick={() => handleSegmentClick(segment.id)}
                  backgroundMode={backgroundMode}
                  onFootnoteClick={handleFootnoteClick}
                  glossary={glossary}
                  onGlossaryClick={handleGlossaryClick}
                />
              );
            })}
          </div>

          {/* End of text */}
          <EndOfTextSection
            scripture={scripture}
            backgroundMode={backgroundMode}
            versionPath={homePath}
          />
        </article>
      </main>

      {/* Audio mini bar */}
      {isAudioActive && (
        <AudioMiniBar
          title={getDisplayTitle(scripture)}
          backgroundMode={backgroundMode}
          isDistractionFree={isDistractionFree}
          audioRef={audioRef as React.RefObject<HTMLAudioElement>}
          isPlaying={isPlaying}
          onTogglePlay={toggleAudio}
          onStop={stopAudio}
        />
      )}
    </div>
  );
}
