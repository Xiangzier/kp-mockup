"use client";

import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { type ContentLanguage, type SecondaryLanguage } from "@/data/reader-scriptures";

export type BackgroundMode = "white" | "sepia" | "dark";
export type ParallelLayout = "side-by-side" | "stacked";

interface ReaderSettingsProps {
  fontSize: number;
  lineHeight: number;
  backgroundMode: BackgroundMode;
  mainLanguage: ContentLanguage;
  secondaryLanguage: SecondaryLanguage;
  parallelLayout: ParallelLayout;
  availableLanguages: ContentLanguage[];
  onFontSizeChange: (size: number) => void;
  onLineHeightChange: (height: number) => void;
  onBackgroundModeChange: (mode: BackgroundMode) => void;
  onMainLanguageChange: (lang: ContentLanguage) => void;
  onSecondaryLanguageChange: (lang: SecondaryLanguage) => void;
  onParallelLayoutChange: (layout: ParallelLayout) => void;
  onReset: () => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const backgroundOptions: { value: BackgroundMode; label: string; bgClassName: string }[] = [
  { value: "white", label: "白色", bgClassName: "bg-white border-neutral-200" },
  { value: "sepia", label: "米色", bgClassName: "bg-[#F5F1E8] border-[#E5DFD3]" },
  { value: "dark", label: "深色", bgClassName: "bg-[#1A1A1A] border-[#333]" },
];

const languageLabels: Record<ContentLanguage, string> = {
  zh_hant_classical: "繁中佛經體",
  zh_hant_modern: "繁中白話",
  zh_hans_modern: "簡中白話",
  tibetan: "藏文",
};

const allLanguages: ContentLanguage[] = ["zh_hant_classical", "zh_hant_modern", "zh_hans_modern", "tibetan"];

const getSheetStyles = (mode: BackgroundMode) => {
  switch (mode) {
    case "sepia":
      return {
        container: "bg-[#F5F1E8] border-[#E5DFD3]",
        text: "text-[#5C4B37]",
        muted: "text-[#8B7355]",
        border: "border-[#E5DFD3]",
        sliderTrack: "#D4C9B8",
        sliderRange: "#8B7355",
        sliderThumb: "#5C4B37",
        buttonBg: "#E5DFD3",
        buttonHover: "#D4C9B8",
        buttonBorder: "#C4B9A8",
        buttonText: "#5C4B37",
        closeButton: "text-[#5C4B37] hover:text-[#3D3225] hover:bg-[#E5DFD3]",
        selectedBg: "#D4C9B8",
        selectedBorder: "#8B7355",
      };
    case "dark":
      return {
        container: "bg-[#1A1A1A] border-[#333]",
        text: "text-[#E5E5E5]",
        muted: "text-[#999]",
        border: "border-[#333]",
        sliderTrack: "#333",
        sliderRange: "#888",
        sliderThumb: "#E5E5E5",
        buttonBg: "#333",
        buttonHover: "#444",
        buttonBorder: "#555",
        buttonText: "#E5E5E5",
        closeButton: "text-[#E5E5E5] hover:text-white hover:bg-[#333]",
        selectedBg: "#444",
        selectedBorder: "#888",
      };
    default:
      return {
        container: "bg-white border-[#E5E5E5]",
        text: "text-[#353432]",
        muted: "text-[#666]",
        border: "border-[#E5E5E5]",
        sliderTrack: "#E5E5E5",
        sliderRange: "#353432",
        sliderThumb: "#353432",
        buttonBg: "#FFFFFF",
        buttonHover: "#F5F5F5",
        buttonBorder: "#E5E5E5",
        buttonText: "#353432",
        closeButton: "text-[#353432] hover:text-[#1A1A1A] hover:bg-[#F5F5F5]",
        selectedBg: "#F5F5F5",
        selectedBorder: "#353432",
      };
  }
};

interface ThemedSliderProps {
  value: number[];
  onValueChange: (value: number[]) => void;
  min: number;
  max: number;
  step: number;
  trackColor: string;
  rangeColor: string;
  thumbColor: string;
}

function ThemedSlider({ value, onValueChange, min, max, step, trackColor, rangeColor, thumbColor }: ThemedSliderProps) {
  return (
    <SliderPrimitive.Root
      value={value}
      onValueChange={onValueChange}
      min={min}
      max={max}
      step={step}
      className="relative flex w-full touch-none select-none items-center flex-1"
    >
      <SliderPrimitive.Track
        className="relative h-2 w-full grow overflow-hidden rounded-full"
        style={{ backgroundColor: trackColor }}
      >
        <SliderPrimitive.Range className="absolute h-full" style={{ backgroundColor: rangeColor }} />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        className="block h-5 w-5 rounded-full border-2 ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        style={{
          backgroundColor: thumbColor,
          borderColor: thumbColor,
        }}
      />
    </SliderPrimitive.Root>
  );
}

export function ReaderSettings({
  fontSize,
  lineHeight,
  backgroundMode,
  mainLanguage,
  secondaryLanguage,
  parallelLayout,
  availableLanguages,
  onFontSizeChange,
  onLineHeightChange,
  onBackgroundModeChange,
  onMainLanguageChange,
  onSecondaryLanguageChange,
  onParallelLayoutChange,
  onReset,
  open,
  onOpenChange,
}: ReaderSettingsProps) {
  const styles = getSheetStyles(backgroundMode);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "h-11 min-h-[44px] px-3 gap-1.5",
            backgroundMode === "sepia"
              ? "text-[#5C4B37] hover:text-[#3D3225] hover:bg-[#E5DFD3]"
              : backgroundMode === "dark"
                ? "text-[#E5E5E5] hover:text-white hover:bg-[#333]"
                : "text-[#353432] hover:text-[#1A1A1A] hover:bg-[#F5F5F5]",
          )}
          aria-label="開啟設定 (按 S)"
        >
          <Settings className="h-5 w-5" aria-hidden="true" />
          <span className="text-sm font-medium hidden xl:inline">調整顯示</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        className={cn("w-full sm:w-[350px] sm:max-w-[350px] flex flex-col", styles.container)}
        side="right"
        closeButtonClassName={styles.closeButton}
      >
        <SheetHeader>
          <SheetTitle className={cn("text-lg", styles.text)}>顯示設定</SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-8 px-1 overflow-y-auto flex-1 pb-8">
          {/* Main Language */}
          <div className="space-y-4">
            <Label className={cn("text-base font-medium", styles.text)}>主要語言</Label>
            <div className="grid grid-cols-2 gap-2">
              {allLanguages.map((lang) => {
                const isAvailable = availableLanguages.includes(lang);
                const isSelected = mainLanguage === lang;
                return (
                  <button
                    key={lang}
                    onClick={() => isAvailable && onMainLanguageChange(lang)}
                    disabled={!isAvailable}
                    className={cn(
                      "py-3 px-2 rounded-lg border-2 text-sm font-medium transition-all",
                      isSelected
                        ? "ring-2 ring-[#F6DB3C] ring-offset-2 ring-offset-transparent border-[#F6DB3C]/50"
                        : cn(styles.border, "hover:opacity-80"),
                      !isAvailable && "opacity-30 cursor-not-allowed"
                    )}
                    style={{
                      backgroundColor: isSelected ? styles.selectedBg : styles.buttonBg,
                      color: styles.buttonText,
                    }}
                  >
                    {languageLabels[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Secondary Language */}
          <div className="space-y-4">
            <Label className={cn("text-base font-medium", styles.text)}>輔助語言</Label>
            <div className="flex flex-wrap gap-2">
              {/* OFF option */}
              <button
                onClick={() => onSecondaryLanguageChange("off")}
                className={cn(
                  "py-2 px-3 rounded-lg border-2 text-sm font-medium transition-all",
                  secondaryLanguage === "off"
                    ? "ring-2 ring-[#F6DB3C] ring-offset-2 ring-offset-transparent border-[#F6DB3C]/50"
                    : cn(styles.border, "hover:opacity-80")
                )}
                style={{
                  backgroundColor: secondaryLanguage === "off" ? styles.selectedBg : styles.buttonBg,
                  color: styles.buttonText,
                }}
              >
                關閉
              </button>
              {allLanguages.map((lang) => {
                const isAvailable = availableLanguages.includes(lang);
                const isSameAsMain = lang === mainLanguage;
                const isDisabled = !isAvailable || isSameAsMain;
                const isSelected = secondaryLanguage === lang;
                return (
                  <button
                    key={lang}
                    onClick={() => !isDisabled && onSecondaryLanguageChange(lang)}
                    disabled={isDisabled}
                    className={cn(
                      "py-2 px-3 rounded-lg border-2 text-sm font-medium transition-all",
                      isSelected
                        ? "ring-2 ring-[#F6DB3C] ring-offset-2 ring-offset-transparent border-[#F6DB3C]/50"
                        : cn(styles.border, "hover:opacity-80"),
                      isDisabled && "opacity-30 cursor-not-allowed"
                    )}
                    style={{
                      backgroundColor: isSelected ? styles.selectedBg : styles.buttonBg,
                      color: styles.buttonText,
                    }}
                  >
                    {languageLabels[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Parallel Layout - only show when secondary language is on */}
          {secondaryLanguage !== "off" && (
            <div className="space-y-4">
              <Label className={cn("text-base font-medium", styles.text)}>對讀排版</Label>
              <div className="flex gap-2">
                {([
                  { value: "side-by-side" as ParallelLayout, label: "左右對讀" },
                  { value: "stacked" as ParallelLayout, label: "上下對讀" },
                ]).map((option) => (
                  <button
                    key={option.value}
                    onClick={() => onParallelLayoutChange(option.value)}
                    className={cn(
                      "flex-1 py-3 px-2 rounded-lg border-2 text-sm font-medium transition-all",
                      parallelLayout === option.value
                        ? "ring-2 ring-[#F6DB3C] ring-offset-2 ring-offset-transparent border-[#F6DB3C]/50"
                        : cn(styles.border, "hover:opacity-80")
                    )}
                    style={{
                      backgroundColor: parallelLayout === option.value ? styles.selectedBg : styles.buttonBg,
                      color: styles.buttonText,
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Font Size */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className={cn("text-base font-medium", styles.text)}>字體大小</Label>
              <span className={cn("text-base", styles.muted)}>{fontSize}px</span>
            </div>
            <div className="flex items-center gap-4">
              <span className={cn("text-sm", styles.muted)}>小</span>
              <ThemedSlider
                value={[fontSize]}
                onValueChange={([value]) => onFontSizeChange(value)}
                min={16}
                max={28}
                step={1}
                trackColor={styles.sliderTrack}
                rangeColor={styles.sliderRange}
                thumbColor={styles.sliderThumb}
              />
              <span className={cn("text-sm", styles.muted)}>大</span>
            </div>
          </div>

          {/* Line Height */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className={cn("text-base font-medium", styles.text)}>行距</Label>
              <span className={cn("text-base", styles.muted)}>{lineHeight.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className={cn("text-sm", styles.muted)}>緊湊</span>
              <ThemedSlider
                value={[lineHeight * 10]}
                onValueChange={([value]) => onLineHeightChange(value / 10)}
                min={14}
                max={24}
                step={1}
                trackColor={styles.sliderTrack}
                rangeColor={styles.sliderRange}
                thumbColor={styles.sliderThumb}
              />
              <span className={cn("text-sm", styles.muted)}>寬鬆</span>
            </div>
          </div>

          {/* Background Color */}
          <div className="space-y-4">
            <Label className={cn("text-base font-medium", styles.text)}>背景色</Label>
            <div className="flex gap-3">
              {backgroundOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => onBackgroundModeChange(option.value)}
                  className={cn(
                    "flex-1 flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all min-h-[80px]",
                    backgroundMode === option.value
                      ? "ring-2 ring-[#F6DB3C] ring-offset-2 ring-offset-transparent border-[#F6DB3C]/50"
                      : cn(styles.border, "hover:opacity-80 active:scale-95"),
                  )}
                >
                  <div className={cn("w-10 h-10 rounded-full border", option.bgClassName)} />
                  <span className={cn("text-sm", styles.text)}>{option.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reset Button */}
          <div className={cn("pt-4 border-t", styles.border)}>
            <button
              onClick={onReset}
              className="w-full h-12 min-h-[48px] text-base rounded-md border transition-colors"
              style={{
                backgroundColor: styles.buttonBg,
                borderColor: styles.buttonBorder,
                color: styles.buttonText,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = styles.buttonHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = styles.buttonBg;
              }}
            >
              恢復預設
            </button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
