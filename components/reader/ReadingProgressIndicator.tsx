"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { type BackgroundMode } from "@/components/reader/ReaderSettings";

interface ReadingProgressIndicatorProps {
  backgroundMode: BackgroundMode;
}

const getStyles = (mode: BackgroundMode) => {
  switch (mode) {
    case "sepia":
      return {
        bg: "bg-[#E5DFD3]/90",
        text: "text-[#5C4B37]",
        bar: "bg-[#B8A88A]",
        track: "bg-[#D5CFC3]",
      };
    case "dark":
      return {
        bg: "bg-[#252525]/90",
        text: "text-[#999]",
        bar: "bg-[#F6DB3C]",
        track: "bg-[#444]",
      };
    default:
      return {
        bg: "bg-white/90",
        text: "text-[#666]",
        bar: "bg-[#F6DB3C]",
        track: "bg-[#E5E5E5]",
      };
  }
};

export function ReadingProgressIndicator({ backgroundMode }: ReadingProgressIndicatorProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const calculateProgress = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const percent = Math.min(Math.round((scrolled / documentHeight) * 100), 100);
      setProgress(percent);
      
      // Show after scrolling a bit
      setIsVisible(scrolled > 100);
    };

    window.addEventListener("scroll", calculateProgress);
    calculateProgress();

    return () => window.removeEventListener("scroll", calculateProgress);
  }, []);

  const styles = getStyles(backgroundMode);

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        "fixed bottom-8 left-1/2 -translate-x-1/2 z-50",
        "px-4 py-2 rounded-full shadow-lg backdrop-blur-sm",
        "flex items-center gap-3",
        "animate-fade-in",
        styles.bg
      )}
    >
      {/* Progress bar */}
      <div className={cn("w-24 h-1.5 rounded-full", styles.track)}>
        <div
          className={cn("h-full rounded-full transition-all duration-150", styles.bar)}
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {/* Percentage */}
      <span className={cn("text-xs font-medium tabular-nums min-w-[2.5rem]", styles.text)}>
        {progress}%
      </span>
    </div>
  );
}
