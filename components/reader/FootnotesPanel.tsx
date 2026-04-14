import { ChevronLeft, ChevronRight, BookOpen, BookText, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { BackgroundMode } from "@/components/ReaderSettings";
import type { Footnote, GlossaryItem } from "@/data/scriptures";

export type PanelTab = "footnotes" | "glossary" | "ai";

interface FootnotesPanelProps {
  isOpen: boolean;
  footnotes: Footnote[];
  glossary: GlossaryItem[];
  activeFootnote?: string;
  activeGlossaryTerm?: string;
  backgroundMode?: BackgroundMode;
  onToggle: () => void;
  onFootnoteClick?: (marker: string) => void;
  onGlossaryClick?: (term: string) => void;
  activeTab?: PanelTab;
  onTabChange?: (tab: PanelTab) => void;
  // AI translation props
  selectedText?: string;
  translationResult?: string;
  isTranslating?: boolean;
  onRetranslate?: () => void;
}

const getBackgroundStyles = (mode: BackgroundMode) => {
  switch (mode) {
    case "sepia":
      return {
        background: "bg-[#F5F1E8]",
        border: "border-[#E5DFD3]",
        text: "text-[#5C4B37]",
        muted: "text-[#8B7355]",
        hover: "hover:bg-[#EDE8DC]",
        active: "bg-[#F6DB3C]/30",
        markerBg: "bg-[#E5DFD3]",
        tabActive: "bg-[#E5DFD3] text-[#5C4B37]",
        tabInactive: "text-[#8B7355] hover:text-[#5C4B37]",
        underline: "decoration-[#B8A88A]",
        quoteBg: "bg-[#EDE8DC]",
        quoteBorder: "border-[#D5CFC3]",
      };
    case "dark":
      return {
        background: "bg-[#1A1A1A]",
        border: "border-[#333]",
        text: "text-[#E5E5E5]",
        muted: "text-[#999]",
        hover: "hover:bg-[#252525]",
        active: "bg-[#F6DB3C]/20",
        markerBg: "bg-[#333]",
        tabActive: "bg-[#333] text-[#E5E5E5]",
        tabInactive: "text-[#666] hover:text-[#E5E5E5]",
        underline: "decoration-[#555]",
        quoteBg: "bg-[#252525]",
        quoteBorder: "border-[#3A3A3A]",
      };
    default:
      return {
        background: "bg-white",
        border: "border-[#E5E5E5]",
        text: "text-[#353432]",
        muted: "text-[#666]",
        hover: "hover:bg-[#F5F5F5]",
        active: "bg-[#F6DB3C]/30",
        markerBg: "bg-[#F0F0F0]",
        tabActive: "bg-[#F0F0F0] text-[#353432]",
        tabInactive: "text-[#888] hover:text-[#353432]",
        underline: "decoration-[#C0C0C0]",
        quoteBg: "bg-[#F8F8F8]",
        quoteBorder: "border-[#E8E8E8]",
      };
  }
};

// Shared panel content (used by both mobile and desktop)
function PanelContent({
  footnotes,
  glossary,
  activeFootnote,
  activeGlossaryTerm,
  backgroundMode = "white",
  onFootnoteClick,
  onGlossaryClick,
  activeTab = "footnotes",
  onTabChange,
  selectedText,
  translationResult,
  isTranslating,
  onRetranslate,
}: Omit<FootnotesPanelProps, "isOpen" | "onToggle">) {
  const styles = getBackgroundStyles(backgroundMode);

  return (
    <div className="flex flex-col h-full min-h-0">
      <Tabs
        value={activeTab}
        onValueChange={(v) => onTabChange?.(v as PanelTab)}
        className="flex flex-col h-full min-h-0"
      >
        <div className={cn("border-b px-2 py-2 shrink-0", styles.border)}>
          <TabsList className={cn("w-full grid grid-cols-3 h-9", styles.background)}>
            <TabsTrigger
              value="footnotes"
              className={cn(
                "text-xs gap-1 data-[state=active]:shadow-none rounded-md transition-colors",
                activeTab === "footnotes" ? styles.tabActive : styles.tabInactive,
              )}
            >
              <BookOpen className="h-3.5 w-3.5" />
              註釋
            </TabsTrigger>
            <TabsTrigger
              value="glossary"
              className={cn(
                "text-xs gap-1 data-[state=active]:shadow-none rounded-md transition-colors",
                activeTab === "glossary" ? styles.tabActive : styles.tabInactive,
              )}
            >
              <BookText className="h-3.5 w-3.5" />
              詞彙
            </TabsTrigger>
            <TabsTrigger
              value="ai"
              className={cn(
                "text-xs gap-1 data-[state=active]:shadow-none rounded-md transition-colors",
                activeTab === "ai" ? styles.tabActive : styles.tabInactive,
              )}
            >
              <Sparkles className="h-3.5 w-3.5" />
              AI助手
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 min-h-0 relative">
          <TabsContent value="footnotes" className="absolute inset-0 m-0 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-4">
                {footnotes.length === 0 ? (
                  <p className={cn("text-sm text-center py-8", styles.muted)}>此經典無註釋</p>
                ) : (
                  footnotes.map((footnote) => (
                    <div
                      key={footnote.marker}
                      id={`footnote-${footnote.marker}`}
                      onClick={() => onFootnoteClick?.(footnote.marker)}
                      className={cn(
                        "p-3 rounded-lg cursor-pointer transition-colors duration-200 min-h-[44px]",
                        activeFootnote === footnote.marker ? styles.active : styles.hover,
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={cn(
                            "flex-shrink-0 inline-flex items-center justify-center w-6 h-6 rounded text-xs font-medium",
                            styles.markerBg,
                            styles.text,
                          )}
                        >
                          {footnote.marker}
                        </span>
                        <p className={cn("text-sm leading-relaxed", styles.text)} style={{ fontSize: "14px" }}>
                          {footnote.text}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="glossary" className="absolute inset-0 m-0 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-3">
                {glossary.length === 0 ? (
                  <p className={cn("text-sm text-center py-8", styles.muted)}>此經典無詞彙</p>
                ) : (
                  glossary.map((item) => (
                    <div
                      key={item.term}
                      id={`glossary-${item.term}`}
                      onClick={() => onGlossaryClick?.(item.term)}
                      className={cn(
                        "p-3 rounded-lg cursor-pointer transition-colors duration-200 min-h-[44px]",
                        activeGlossaryTerm === item.term ? styles.active : styles.hover,
                      )}
                    >
                      <div className="space-y-2">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className={cn("font-medium", styles.text)} style={{ fontSize: "14px" }}>
                            {item.term}
                          </span>
                          <span className={cn("text-xs", styles.muted)}>{item.sanskrit}</span>
                        </div>
                        <p
                          className={cn("text-sm font-['Noto_Serif_Tibetan',serif]", styles.muted)}
                          lang="bo"
                          style={{ fontSize: "13px" }}
                        >
                          {item.tibetan}
                        </p>
                        <p className={cn("text-sm leading-relaxed", styles.text)} style={{ fontSize: "14px" }}>
                          {item.definition}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="ai" className="absolute inset-0 m-0 overflow-hidden flex flex-col">
            <ScrollArea className="flex-1">
              <div className="p-4 space-y-4">
                {!selectedText ? (
                  <div className={cn("text-center py-12 space-y-3", styles.muted)}>
                    <Sparkles className="h-8 w-8 mx-auto opacity-50" />
                    <p className="text-sm">選取經文後點擊「AI翻譯」</p>
                    <p className="text-xs opacity-70">可翻譯藏文或解釋中文內容</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <p className={cn("text-xs font-medium", styles.muted)}>選取的文字</p>
                      <div
                        className={cn(
                          "p-3 rounded-lg border text-sm leading-relaxed",
                          styles.quoteBg,
                          styles.quoteBorder,
                          styles.text,
                        )}
                      >
                        「{selectedText}」
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={onRetranslate}
                        disabled={isTranslating}
                        className={cn(
                          "flex-1 h-8 text-xs gap-1.5",
                          backgroundMode === "dark" && "border-[#444] hover:bg-[#333]",
                        )}
                      >
                        <RefreshCw className={cn("h-3 w-3", isTranslating && "animate-spin")} />
                        重新翻譯
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <p className={cn("text-xs font-medium", styles.muted)}>翻譯結果</p>
                      <div className={cn("p-3 rounded-lg min-h-[100px]", styles.quoteBg, styles.quoteBorder)}>
                        {isTranslating ? (
                          <div className="flex items-center justify-center py-8">
                            <Loader2 className={cn("h-5 w-5 animate-spin", styles.muted)} />
                          </div>
                        ) : translationResult ? (
                          <p className={cn("text-sm leading-relaxed", styles.text)}>{translationResult}</p>
                        ) : null}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </ScrollArea>
            <div className={cn("border-t px-4 py-3 text-center", styles.border)}>
              <p className={cn("text-xs", styles.muted)}>由 Dharmamitra 提供</p>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

export function FootnotesPanel(props: FootnotesPanelProps) {
  const { isOpen, backgroundMode = "white", onToggle } = props;
  const styles = getBackgroundStyles(backgroundMode);

  return (
    <>
      {/* Mobile: Sheet-based panel */}
      <div className="md:hidden">
        <Sheet open={isOpen} onOpenChange={onToggle}>
          <SheetContent side="right" className={cn("w-full sm:w-[350px] p-0 flex flex-col", styles.background)}>
            <SheetHeader className={cn("px-4 py-4 border-b", styles.border)}>
              <SheetTitle className={cn("text-lg", styles.text)}>閱讀助手</SheetTitle>
            </SheetHeader>
            <div className="flex-1 min-h-0 overflow-hidden">
              <PanelContent {...props} />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop: Fixed sidebar */}
      <div className="hidden md:block print:hidden">
        <aside
          className={cn(
            "fixed right-0 top-14 h-[calc(100vh-3.5rem)] border-l transition-all duration-300 ease-in-out z-40",
            styles.background,
            styles.border,
            isOpen ? "w-[300px]" : "w-0",
          )}
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className={cn(
              "absolute -left-10 top-4 h-10 w-10 rounded-l-md rounded-r-none border border-r-0 transition-colors",
              styles.background,
              styles.border,
              styles.muted,
              "hover:opacity-100",
            )}
          >
            {isOpen ? <ChevronRight className="h-4 w-4" /> : <BookOpen className="h-4 w-4" />}
            <span className="sr-only">{isOpen ? "收起面板" : "展開面板"}</span>
          </Button>

          <div
            className={cn(
              "w-[300px] h-full flex flex-col transition-opacity duration-200",
              isOpen ? "opacity-100" : "opacity-0 pointer-events-none",
            )}
          >
            <PanelContent {...props} />
          </div>
        </aside>
      </div>
    </>
  );
}
