"use client";

import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type BackgroundMode } from "@/components/reader/ReaderSettings";

interface DistractionFreeControlsProps {
  backgroundMode: BackgroundMode;
  onExit: () => void;
}

const getStyles = (mode: BackgroundMode) => {
  switch (mode) {
    case "sepia":
      return {
        bg: "bg-[#E5DFD3]/80",
        text: "text-[#5C4B37]",
        hover: "hover:bg-[#D5CFC3]",
      };
    case "dark":
      return {
        bg: "bg-[#333]/80",
        text: "text-[#999]",
        hover: "hover:bg-[#444]",
      };
    default:
      return {
        bg: "bg-white/80",
        text: "text-[#666]",
        hover: "hover:bg-[#F0F0F0]",
      };
  }
};

export function DistractionFreeControls({ backgroundMode, onExit }: DistractionFreeControlsProps) {
  const styles = getStyles(backgroundMode);

  return (
    <div className="fixed top-4 right-4 z-50 animate-fade-in">
      <Button
        variant="ghost"
        size="icon"
        onClick={onExit}
        className={cn(
          "h-10 w-10 rounded-full backdrop-blur-sm shadow-lg",
          styles.bg,
          styles.text,
          styles.hover
        )}
        title="退出專注模式 (Esc)"
      >
        <X className="h-5 w-5" />
        <span className="sr-only">退出專注模式</span>
      </Button>
    </div>
  );
}
